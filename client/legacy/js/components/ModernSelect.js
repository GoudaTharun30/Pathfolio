/**
 * ModernSelect — Select11-style Popover Dropdown Controller
 * Upgrades native <select> elements in-place while preserving .value,
 * onchange handlers, and DOM id lookups.
 */
(function (window) {
  'use strict';

  const CHEVRON_SVG = `
    <svg class="modern-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  `;

  const CHECK_SVG = `
    <svg class="modern-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5"/>
    </svg>
  `;

  let activeInstance = null;
  let nextUid = 1;

  class ModernSelectInstance {
    constructor(selectEl) {
      this.uid = `ms-${nextUid++}`;
      this.selectEl = selectEl;
      this.isOpen = false;
      this.highlightedIndex = -1;
      this.groupLabel = selectEl.getAttribute('data-select-label') || 'Options';
      this.placeholder = selectEl.getAttribute('data-placeholder') || 'Select an option';

      this.buildDOM();
      this.syncFromSelect();
      this.bindEvents();
    }

    buildDOM() {
      const parent = this.selectEl.parentNode;
      this.root = document.createElement('div');
      this.root.className = 'modern-select-root';
      this.root.setAttribute('data-ms-owner', this.uid);

      parent.insertBefore(this.root, this.selectEl);
      this.selectEl.classList.add('modern-select-native-hidden');
      this.selectEl.tabIndex = -1;
      this.selectEl.setAttribute('aria-hidden', 'true');
      this.root.appendChild(this.selectEl);

      this.trigger = document.createElement('button');
      this.trigger.type = 'button';
      this.trigger.className = 'modern-select-trigger';
      this.trigger.setAttribute('role', 'combobox');
      this.trigger.setAttribute('aria-haspopup', 'listbox');
      this.trigger.setAttribute('aria-expanded', 'false');
      if (this.selectEl.id) {
        this.trigger.setAttribute('data-for-select', this.selectEl.id);
      }

      this.valueSpan = document.createElement('span');
      this.valueSpan.className = 'modern-select-value';
      this.trigger.appendChild(this.valueSpan);
      this.trigger.insertAdjacentHTML('beforeend', CHEVRON_SVG);
      this.root.appendChild(this.trigger);

      this.content = document.createElement('div');
      this.content.className = 'modern-select-content';
      this.content.setAttribute('role', 'listbox');
      this.content.setAttribute('data-ms-for', this.uid);
      document.body.appendChild(this.content);
    }

    getOptions() {
      return Array.from(this.selectEl.options);
    }

    syncFromSelect() {
      const options = this.getOptions();
      const selectedOpt = options[this.selectEl.selectedIndex] || options[0];

      if (selectedOpt) {
        this.valueSpan.textContent = selectedOpt.textContent.trim();
        this.valueSpan.classList.toggle('is-placeholder', selectedOpt.value === '' && !!this.placeholder);
      } else {
        this.valueSpan.textContent = this.placeholder;
        this.valueSpan.classList.add('is-placeholder');
      }

      this.content.innerHTML = '';

      if (this.groupLabel) {
        const labelEl = document.createElement('div');
        labelEl.className = 'modern-select-label';
        labelEl.textContent = this.groupLabel;
        this.content.appendChild(labelEl);
      }

      this.itemButtons = options.map((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'modern-select-item';
        btn.setAttribute('role', 'option');
        btn.setAttribute('data-value', opt.value);
        btn.setAttribute('aria-selected', String(idx === this.selectEl.selectedIndex));

        const textSpan = document.createElement('span');
        textSpan.textContent = opt.textContent.trim();
        btn.appendChild(textSpan);
        btn.insertAdjacentHTML('beforeend', CHECK_SVG);

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.selectIndex(idx);
          this.close();
          this.trigger.focus();
        });

        btn.addEventListener('mouseenter', () => {
          this.setHighlighted(idx);
        });

        this.content.appendChild(btn);
        return btn;
      });
    }

    setHighlighted(idx) {
      this.highlightedIndex = idx;
      if (!this.itemButtons) return;
      this.itemButtons.forEach((btn, i) => {
        btn.classList.toggle('is-highlighted', i === idx);
      });
    }

    selectIndex(idx) {
      const options = this.getOptions();
      if (!options[idx]) return;
      const changed = this.selectEl.selectedIndex !== idx;
      this.selectEl.selectedIndex = idx;
      this.syncFromSelect();
      if (changed) {
        this.selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    positionPopover() {
      const rect = this.trigger.getBoundingClientRect();
      const sideOffset = 4;
      this.content.style.width = `${rect.width}px`;
      this.content.style.left = `${rect.left}px`;

      const contentHeight = Math.min(280, this.content.scrollHeight || 200);
      const spaceBelow = window.innerHeight - rect.bottom - sideOffset;
      const spaceAbove = rect.top - sideOffset;

      if (spaceBelow < contentHeight && spaceAbove > spaceBelow) {
        this.content.style.top = `${Math.max(8, rect.top - contentHeight - sideOffset)}px`;
      } else {
        this.content.style.top = `${rect.bottom + sideOffset}px`;
      }
    }

    open() {
      if (activeInstance && activeInstance !== this) {
        activeInstance.close();
      }
      this.syncFromSelect();
      this.positionPopover();
      this.isOpen = true;
      activeInstance = this;
      this.trigger.setAttribute('aria-expanded', 'true');
      this.content.classList.add('open');
      this.setHighlighted(Math.max(0, this.selectEl.selectedIndex));
    }

    close() {
      if (!this.isOpen) return;
      this.isOpen = false;
      if (activeInstance === this) activeInstance = null;
      this.trigger.setAttribute('aria-expanded', 'false');
      this.content.classList.remove('open');
    }

    toggle() {
      if (this.isOpen) this.close();
      else this.open();
    }

    bindEvents() {
      this.trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggle();
      });

      this.trigger.addEventListener('keydown', (e) => {
        const count = this.getOptions().length;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (this.isOpen && this.highlightedIndex >= 0) {
            this.selectIndex(this.highlightedIndex);
            this.close();
          } else {
            this.open();
          }
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (!this.isOpen) this.open();
          else this.setHighlighted((this.highlightedIndex + 1) % count);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (!this.isOpen) this.open();
          else this.setHighlighted((this.highlightedIndex - 1 + count) % count);
        } else if (e.key === 'Escape') {
          this.close();
        }
      });

      this.selectEl.addEventListener('change', () => {
        this.syncFromSelect();
      });

      this._onDocClick = (e) => {
        if (this.isOpen && !this.root.contains(e.target) && !this.content.contains(e.target)) {
          this.close();
        }
      };
      this._onReposition = () => {
        if (this.isOpen) this.positionPopover();
      };

      document.addEventListener('click', this._onDocClick);
      window.addEventListener('scroll', this._onReposition, true);
      window.addEventListener('resize', this._onReposition);
    }

    destroy() {
      document.removeEventListener('click', this._onDocClick);
      window.removeEventListener('scroll', this._onReposition, true);
      window.removeEventListener('resize', this._onReposition);
      if (this.content && this.content.parentNode) {
        this.content.parentNode.removeChild(this.content);
      }
    }
  }

  const instances = new WeakMap();

  const ModernSelect = {
    upgradeAll(root = document) {
      // Clean up orphaned popovers whose owner root is no longer in the DOM
      document.querySelectorAll('body > .modern-select-content').forEach((el) => {
        const uid = el.getAttribute('data-ms-for');
        if (!uid || !document.querySelector(`.modern-select-root[data-ms-owner="${uid}"]`)) {
          el.remove();
        }
      });

      const selects = root.querySelectorAll('select.form-control');
      selects.forEach((sel) => {
        if (instances.has(sel) || sel.closest('.modern-select-root')) return;
        const inst = new ModernSelectInstance(sel);
        instances.set(sel, inst);
      });
    }
  };

  window.ModernSelect = ModernSelect;
})(window);
