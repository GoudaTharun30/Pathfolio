/**
 * RubberSegment — Vanilla JS + CSS implementation matching React Bits <RubberSegment />
 * Supports spring dilate/squash/relax, rubber-band overdrag, flick momentum,
 * clip-path inverted label reveal, keyboard navigation, and reduced motion.
 */
(function (window) {
  'use strict';

  const DILATE = 0.19;
  const HANDOFF = 0.15;
  const FLICK = 110;
  const MAX_VELOCITY = 2000;
  const DEADZONE = 4;
  const SLOP = 10;
  const RUBBER = 0.55;
  const SIZES = {
    sm: { height: 28, font: 12, pad: 10, min: 36 },
    md: { height: 36, font: 13, pad: 14, min: 44 },
    lg: { height: 44, font: 14, pad: 18, min: 48 }
  };

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const rubber = (over, dim) => (over * dim * RUBBER) / (dim + RUBBER * Math.abs(over));
  const project = (v, glide) => {
    const d = 1 - 0.1 * Math.pow(0.05, glide / 100);
    return ((v / 1000) * d) / (1 - d);
  };
  const velocityOf = (hist, now) => {
    const recent = hist.filter(([t]) => now - t <= 100);
    if (recent.length < 2) return 0;
    const [t0, x0] = recent[0];
    const [t1, x1] = recent[recent.length - 1];
    return t1 - t0 >= 8 ? ((x1 - x0) / (t1 - t0)) * 1000 : 0;
  };
  const nearestSlot = (slots, x) => {
    let best = 0;
    for (let i = 1; i < slots.length; i++) {
      if (Math.abs((slots[i].l + slots[i].r) / 2 - x) < Math.abs((slots[best].l + slots[best].r) / 2 - x)) {
        best = i;
      }
    }
    return best;
  };

  // Cubic-bezier(0.23, 1, 0.32, 1) ease-out approximation
  const easeOutQuint = (p) => 1 - Math.pow(1 - p, 4);

  // Damped spring solver (supports bounce 0 and 0.2)
  function createAnimator(initial) {
    let val = initial;
    let vel = 0;
    let raf = 0;
    let listeners = [];

    const notify = () => {
      for (let i = 0; i < listeners.length; i++) listeners[i](val);
    };

    return {
      get: () => val,
      getVelocity: () => vel,
      onChange: (fn) => listeners.push(fn),
      set: (next) => {
        val = next;
        notify();
      },
      jump: (next) => {
        cancelAnimationFrame(raf);
        val = next;
        vel = 0;
        notify();
      },
      stop: () => {
        cancelAnimationFrame(raf);
      },
      animateTo: (target, opts = {}) => {
        cancelAnimationFrame(raf);
        const duration = Math.max(0.01, opts.duration || 0.3);
        const mode = opts.mode || 'spring';
        const bounce = opts.bounce || 0;
        const startVal = val;
        const startTime = performance.now();

        if (mode === 'tween') {
          return new Promise((resolve) => {
            const step = (now) => {
              const p = Math.min(1, (now - startTime) / (duration * 1000));
              const eased = easeOutQuint(p);
              const prev = val;
              val = startVal + (target - startVal) * eased;
              vel = (val - prev) * 60;
              notify();
              if (p < 1) {
                raf = requestAnimationFrame(step);
              } else {
                val = target;
                vel = 0;
                notify();
                resolve();
              }
            };
            raf = requestAnimationFrame(step);
          });
        }

        // Critically or lightly underdamped spring matching duration & bounce
        const omega = (2 * Math.PI) / (duration * 1.15);
        const zeta = bounce > 0 ? 1 - bounce * 1.6 : 1.0;
        let x = val - target;
        let v = opts.velocity !== undefined ? opts.velocity : vel;
        let lastTime = startTime;

        return new Promise((resolve) => {
          const step = (now) => {
            const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
            lastTime = now;
            const acc = -omega * omega * x - 2 * zeta * omega * v;
            v += acc * dt;
            x += v * dt;
            val = target + x;
            vel = v;
            notify();

            if (Math.abs(x) < 0.15 && Math.abs(v) < 1.5) {
              val = target;
              vel = 0;
              notify();
              resolve();
            } else {
              raf = requestAnimationFrame(step);
            }
          };
          raf = requestAnimationFrame(step);
        });
      }
    };
  }

  class RubberSegmentControl {
    constructor(mountEl, options = {}) {
      this.mountEl = mountEl;
      this.opts = {
        items: [],
        value: undefined,
        defaultValue: undefined,
        onChange: null,
        trackColor: '#27272a',
        thumbColor: '#fafafa',
        textColor: '#fafafa',
        activeTextColor: '#18181b',
        size: 'md',
        radius: 10,
        inset: 3,
        equalSlots: true,
        stretch: 100,
        squash: 3,
        speed: 1,
        glide: 75,
        draggable: true,
        disabled: false,
        className: '',
        ariaLabel: 'Segmented control',
        ...options
      };

      this.list = this.opts.items.map((item) =>
        typeof item === 'string' ? { value: item, label: item } : item
      );
      const initialVal = this.opts.value !== undefined
        ? this.opts.value
        : (this.opts.defaultValue ?? this.list[0]?.value);
      this.currentValue = initialVal;
      this.index = Math.max(0, this.list.findIndex((it) => it.value === this.currentValue));
      this.committed = this.index;

      this.slots = [];
      this.box = null;
      this.handoffTimer = 0;
      this.drag = null;
      this.gen = 0;
      this.innerW = 0;

      this.edgeL = createAnimator(0);
      this.edgeR = createAnimator(0);
      this.edgeL.onChange(() => this.updateClipPath());
      this.edgeR.onChange(() => this.updateClipPath());

      this.render();
      this.bindEvents();
      this.measure();
    }

    isReducedMotion() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    t(seconds) {
      return seconds / (this.opts.speed || 1);
    }

    updateClipPath() {
      if (!this.thumbEl) return;
      const thumbRadius = Math.max(0, this.opts.radius - this.opts.inset);
      const right = Math.max(0, this.innerW - this.edgeR.get());
      const left = Math.max(0, this.edgeL.get());
      this.thumbEl.style.clipPath = `inset(0 ${right}px 0 ${left}px round ${thumbRadius}px)`;
    }

    render() {
      const o = this.opts;
      const preset = SIZES[o.size] || SIZES.md;
      const thumbRadius = Math.max(0, o.radius - o.inset);

      const track = document.createElement('div');
      track.setAttribute('role', 'radiogroup');
      track.setAttribute('aria-label', o.ariaLabel);
      if (o.disabled) track.setAttribute('aria-disabled', 'true');
      if (o.equalSlots) track.setAttribute('data-equal', '');
      if (o.draggable && !o.disabled) track.setAttribute('data-draggable', '');
      track.className = `rubber-segment${o.className ? ` ${o.className}` : ''}`;

      track.style.setProperty('--rs-track', o.trackColor);
      track.style.setProperty('--rs-thumb', o.thumbColor);
      track.style.setProperty('--rs-ink', o.textColor);
      track.style.setProperty('--rs-ink-active', o.activeTextColor);
      track.style.setProperty('--rs-radius', `${o.radius}px`);
      track.style.setProperty('--rs-inset', `${o.inset}px`);
      track.style.setProperty('--rs-thumb-radius', `${thumbRadius}px`);
      track.style.setProperty('--rs-h', `${preset.height}px`);
      track.style.setProperty('--rs-font', `${preset.font}px`);
      track.style.setProperty('--rs-pad', `${preset.pad}px`);
      track.style.setProperty('--rs-min', `${preset.min}px`);

      this.itemEls = this.list.map((item, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(i === this.index));
        btn.tabIndex = i === this.index ? 0 : -1;
        btn.disabled = !!o.disabled;
        btn.className = 'rubber-segment__item';
        btn.innerHTML = `${item.icon ? item.icon : ''}${item.label}`;
        track.appendChild(btn);
        return btn;
      });

      const thumb = document.createElement('div');
      thumb.className = 'rubber-segment__thumb';
      thumb.setAttribute('aria-hidden', 'true');
      this.list.forEach((item) => {
        const span = document.createElement('span');
        span.className = 'rubber-segment__item rubber-segment__copy';
        span.innerHTML = `${item.icon ? item.icon : ''}${item.label}`;
        thumb.appendChild(span);
      });
      track.appendChild(thumb);

      this.mountEl.innerHTML = '';
      this.mountEl.appendChild(track);
      this.trackEl = track;
      this.thumbEl = thumb;
    }

    jumpTo(i) {
      const s = this.slots[i];
      if (!s) return;
      clearTimeout(this.handoffTimer);
      this.gen += 1;
      this.edgeL.jump(s.l);
      this.edgeR.jump(s.r);
      this.updateClipPath();
    }

    measure() {
      if (!this.trackEl) return;
      const rect = this.trackEl.getBoundingClientRect();
      if (rect.width === 0) return;
      this.box = rect;
      this.slots = this.list.map((_, i) => {
        const el = this.itemEls[i];
        if (!el) return { l: 0, r: 0 };
        const r = el.getBoundingClientRect();
        return {
          l: r.left - rect.left - this.opts.inset,
          r: r.right - rect.left - this.opts.inset
        };
      });
      this.innerW = rect.width - this.opts.inset * 2;
      this.jumpTo(this.committed);
    }

    syncCheckedDOM() {
      this.itemEls.forEach((btn, i) => {
        btn.setAttribute('aria-checked', String(i === this.index));
        btn.tabIndex = i === this.index ? 0 : -1;
      });
    }

    setValue(newVal) {
      const idx = this.list.findIndex((it) => it.value === newVal);
      if (idx === -1 || idx === this.index) return;
      this.currentValue = newVal;
      this.index = idx;
      this.committed = idx;
      this.syncCheckedDOM();
      this.jumpTo(idx);
    }

    commit(i) {
      this.committed = i;
      if (i === this.index) return;
      this.index = i;
      this.currentValue = this.list[i].value;
      this.syncCheckedDOM();
      if (typeof this.opts.onChange === 'function') {
        this.opts.onChange(this.list[i].value, i);
      }
    }

    land(to, v, flick, withSquash) {
      const b = this.slots[to];
      if (!b) return;
      const g = ++this.gen;
      const dir = Math.sign((b.l + b.r) / 2 - (this.edgeL.get() + this.edgeR.get()) / 2) || 1;
      const [lead, leadTo, trail, trailTo] =
        dir > 0 ? [this.edgeR, b.r, this.edgeL, b.l] : [this.edgeL, b.l, this.edgeR, b.r];
      const velFor = (mv) => clamp(v === null ? mv.getVelocity() : v, -MAX_VELOCITY, MAX_VELOCITY);

      lead.animateTo(leadTo, {
        mode: 'spring',
        duration: this.t(flick ? 0.4 : 0.3),
        bounce: flick ? 0.2 : 0,
        velocity: velFor(lead)
      });

      const trailVel = velFor(trail);
      if (!withSquash || this.opts.squash <= 0) {
        trail.animateTo(trailTo, {
          mode: 'spring',
          duration: this.t(0.3),
          bounce: 0,
          velocity: trailVel
        });
        return;
      }

      trail
        .animateTo(trailTo + dir * this.opts.squash, {
          mode: 'spring',
          duration: this.t(0.3),
          bounce: 0,
          velocity: trailVel
        })
        .then(() => {
          if (this.gen === g) {
            trail.animateTo(trailTo, {
              mode: 'spring',
              duration: this.t(0.16),
              bounce: 0
            });
          }
        });
    }

    travel(from, to) {
      const a = this.slots[from];
      const b = this.slots[to];
      if (!a || !b) return;
      clearTimeout(this.handoffTimer);
      this.gen += 1;
      if (this.isReducedMotion()) {
        this.edgeL.jump(b.l);
        this.edgeR.jump(b.r);
        return;
      }
      const u = this.opts.stretch / 100;
      const tween = { mode: 'tween', duration: this.t(DILATE) };
      this.edgeL.animateTo(b.l + (Math.min(a.l, b.l) - b.l) * u, tween);
      this.edgeR.animateTo(b.r + (Math.max(a.r, b.r) - b.r) * u, tween);
      this.handoffTimer = setTimeout(() => this.land(to, null, false, true), this.t(HANDOFF) * 1000);
    }

    localX(e) {
      return e.clientX - (this.box ? this.box.left : 0) - this.opts.inset;
    }

    bindEvents() {
      const reduce = this.isReducedMotion();

      this.itemEls.forEach((btn, i) => {
        btn.addEventListener('pointerdown', (e) => {
          if (this.opts.disabled || this.drag || e.button !== 0) return;
          this.box = this.trackEl.getBoundingClientRect();
          try {
            btn.setPointerCapture(e.pointerId);
          } catch {}
          const x = this.localX(e);
          const onThumb = this.opts.draggable && x >= this.edgeL.get() && x <= this.edgeR.get();
          this.drag = {
            id: e.pointerId,
            x0: x,
            slot: i,
            onThumb,
            live: false,
            offset: 0,
            w: 0,
            hist: [[e.timeStamp, x]]
          };
          if (onThumb) {
            clearTimeout(this.handoffTimer);
            this.gen += 1;
            this.edgeL.stop();
            this.edgeR.stop();
          } else if (!reduce) {
            btn.dataset.pressed = '';
          }
        });

        btn.addEventListener('keydown', (e) => {
          if (this.opts.disabled) return;
          const last = this.list.length - 1;
          let next = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = Math.min(last, this.index + 1);
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = Math.max(0, this.index - 1);
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = last;
          if (next === null) return;
          e.preventDefault();
          if (next === this.index) return;
          this.commit(next);
          this.jumpTo(next);
          this.itemEls[next]?.focus();
        });
      });

      const release = () => {
        const d = this.drag;
        this.drag = null;
        if (this.trackEl) delete this.trackEl.dataset.held;
        if (d) {
          const el = this.itemEls[d.slot];
          if (el) delete el.dataset.pressed;
        }
        return d;
      };

      this.trackEl.addEventListener('pointermove', (e) => {
        const d = this.drag;
        if (!d || e.pointerId !== d.id || !d.onThumb) return;
        const x = this.localX(e);
        d.hist.push([e.timeStamp, x]);
        if (d.hist.length > 8) d.hist.shift();
        if (!d.live) {
          if (Math.abs(x - d.x0) < DEADZONE) return;
          d.live = true;
          d.offset = x - this.edgeL.get();
          d.w = this.edgeR.get() - this.edgeL.get();
          this.trackEl.dataset.held = '';
        }
        const width = this.innerW;
        const l = x - d.offset;
        const maxL = width - d.w;
        if (reduce) {
          const c = clamp(l, 0, maxL);
          this.edgeL.set(c);
          this.edgeR.set(c + d.w);
        } else if (l < 0) {
          this.edgeL.set(0);
          this.edgeR.set(d.w - rubber(-l, d.w));
        } else if (l > maxL) {
          this.edgeR.set(width);
          this.edgeL.set(maxL + rubber(l - maxL, d.w));
        } else {
          this.edgeL.set(l);
          this.edgeR.set(l + d.w);
        }
      });

      const onUp = (e) => {
        const d = this.drag;
        if (!d || e.pointerId !== d.id) return;
        release();
        const x = this.localX(e);
        if (!d.live) {
          if (Math.abs(x - d.x0) <= SLOP && d.slot !== this.committed) {
            const from = this.committed;
            this.commit(d.slot);
            this.travel(from, d.slot);
          }
          return;
        }
        const v = velocityOf(d.hist, e.timeStamp);
        const flick = Math.abs(v) > FLICK;
        let to = nearestSlot(
          this.slots,
          (this.edgeL.get() + this.edgeR.get()) / 2 + project(v, this.opts.glide)
        );
        if (flick && to === this.committed) {
          to = clamp(to + Math.sign(v), 0, this.list.length - 1);
        }
        this.commit(to);
        if (reduce) this.jumpTo(to);
        else this.land(to, v, flick, flick);
      };

      const onCancel = (e) => {
        const d = this.drag;
        if (!d || e.pointerId !== d.id) return;
        release();
        if (!d.live) return;
        if (reduce) this.jumpTo(this.committed);
        else this.land(this.committed, null, false, false);
      };

      this.trackEl.addEventListener('pointerup', onUp);
      this.trackEl.addEventListener('pointercancel', onCancel);
      this.trackEl.addEventListener('lostpointercapture', onCancel);

      if (window.ResizeObserver) {
        this.resizeObserver = new ResizeObserver(() => this.measure());
        this.resizeObserver.observe(this.trackEl);
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => this.measure());
      }
    }

    destroy() {
      clearTimeout(this.handoffTimer);
      this.edgeL.stop();
      this.edgeR.stop();
      if (this.resizeObserver) this.resizeObserver.disconnect();
    }
  }

  window.RubberSegment = RubberSegmentControl;
})(window);
