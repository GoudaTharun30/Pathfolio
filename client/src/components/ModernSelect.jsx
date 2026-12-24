import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';

export default function ModernSelect({ id, value, onChange, options = [], label = 'Options', placeholder = 'Select an option' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [pos, setPos] = useState({ top: 0, left: 0, minWidth: 180 });
  const triggerRef = useRef(null);
  const contentRef = useRef(null);

  const selectedIndex = options.findIndex(o => o.value === value);
  const selectedOpt = selectedIndex >= 0 ? options[selectedIndex] : options[0];

  const updatePosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 6,
      left: rect.left,
      minWidth: Math.max(rect.width, 160)
    });
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    updatePosition();
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0);

    const onDocClick = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        contentRef.current?.contains(e.target)
      ) {
        return;
      }
      setIsOpen(false);
    };
    const onScrollOrResize = () => updatePosition();
    document.addEventListener('click', onDocClick);
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, true);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize, true);
    };
  }, [isOpen, selectedIndex]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      else setHighlightedIndex(i => Math.min(options.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      else setHighlightedIndex(i => Math.max(0, i - 1));
    } else if ((e.key === 'Enter' || e.key === ' ') && isOpen && highlightedIndex >= 0) {
      e.preventDefault();
      const opt = options[highlightedIndex];
      if (opt) onChange(opt.value);
      setIsOpen(false);
    } else if (e.key === ' ' && !isOpen) {
      e.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <div className="modern-select-root">
      <select
        id={id}
        className="form-control modern-select-native-hidden"
        value={value}
        onChange={e => onChange(e.target.value)}
        tabIndex={-1}
        aria-hidden="true"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>

      <button
        ref={triggerRef}
        type="button"
        className={`modern-select-trigger${isOpen ? ' is-open' : ''}`}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen ? 'true' : 'false'}
        data-for-select={id}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(v => !v);
        }}
        onKeyDown={handleKeyDown}
      >
        <span className={`modern-select-value${selectedOpt && selectedOpt.value === '' && placeholder ? ' is-placeholder' : ''}`}>
          {selectedOpt ? selectedOpt.label : placeholder}
        </span>
        <svg className="modern-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && ReactDOM.createPortal(
        <div
          ref={contentRef}
          className="modern-select-content open"
          role="listbox"
          style={{
            position: 'fixed',
            top: `${pos.top}px`,
            left: `${pos.left}px`,
            minWidth: `${pos.minWidth}px`,
            zIndex: 9999
          }}
        >
          {label && <div className="modern-select-label">{label}</div>}
          {options.map((opt, idx) => (
            <button
              key={opt.value}
              type="button"
              className={`modern-select-item${idx === highlightedIndex ? ' is-highlighted' : ''}`}
              role="option"
              data-value={opt.value}
              aria-selected={String(opt.value === value)}
              onMouseEnter={() => setHighlightedIndex(idx)}
              onClick={(e) => {
                e.stopPropagation();
                onChange(opt.value);
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <span>{opt.label}</span>
              <svg className="modern-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </button>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
}
