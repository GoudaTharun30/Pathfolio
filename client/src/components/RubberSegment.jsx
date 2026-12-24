import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const SIZES = {
  sm: { height: 28, font: 12, pad: 10, min: 36 },
  md: { height: 36, font: 13, pad: 14, min: 44 },
  lg: { height: 44, font: 14, pad: 18, min: 48 }
};

export default function RubberSegment({
  items = [],
  value,
  onChange,
  size = 'md',
  radius = 10,
  inset = 3,
  equalSlots = true,
  trackColor = '#27272a',
  thumbColor = '#fafafa',
  textColor = '#fafafa',
  activeTextColor = '#18181b',
  disabled = false,
  className = '',
  ariaLabel = 'Segmented control'
}) {
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const [clip, setClip] = useState({ left: 0, right: 0, ready: false });

  const sz = SIZES[size] || SIZES.md;
  const thumbRadius = Math.max(0, radius - inset);
  const activeIdx = Math.max(0, items.findIndex(it => it.value === value));

  const measure = useCallback(() => {
    const track = trackRef.current;
    const btn = itemRefs.current[activeIdx];
    if (!track || !btn) return;
    const trackRect = track.getBoundingClientRect();
    if (trackRect.width === 0) return;
    const btnRect = btn.getBoundingClientRect();
    const innerW = Math.max(0, trackRect.width - inset * 2);
    const l = Math.max(0, btnRect.left - trackRect.left - inset);
    const r = Math.max(0, btnRect.right - trackRect.left - inset);
    setClip({
      left: l,
      right: Math.max(0, innerW - r),
      ready: true
    });
  }, [activeIdx, inset]);

  useLayoutEffect(() => {
    measure();
  }, [measure, items.length, size]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measure());
      ro.observe(track);
    }
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measure());
    }
    return () => {
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, [measure]);

  const handleKeyDown = (e) => {
    if (disabled || !items.length) return;
    const last = items.length - 1;
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = Math.min(last, activeIdx + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = Math.max(0, activeIdx - 1);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    if (next === activeIdx) return;
    onChange && onChange(items[next].value);
    itemRefs.current[next]?.focus();
  };

  return (
    <div
      ref={trackRef}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled ? 'true' : undefined}
      data-equal={equalSlots ? '' : undefined}
      className={`rubber-segment${className ? ` ${className}` : ''}`}
      style={{
        '--rs-track': trackColor,
        '--rs-thumb': thumbColor,
        '--rs-ink': textColor,
        '--rs-ink-active': activeTextColor,
        '--rs-radius': `${radius}px`,
        '--rs-inset': `${inset}px`,
        '--rs-thumb-radius': `${thumbRadius}px`,
        '--rs-h': `${sz.height}px`,
        '--rs-font': `${sz.font}px`,
        '--rs-pad': `${sz.pad}px`,
        '--rs-min': `${sz.min}px`
      }}
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIdx;
        return (
          <button
            key={item.value}
            ref={el => { itemRefs.current[idx] = el; }}
            type="button"
            role="radio"
            aria-checked={isActive ? 'true' : 'false'}
            tabIndex={isActive ? 0 : -1}
            disabled={disabled}
            className="rubber-segment__item"
            onClick={() => !disabled && onChange && onChange(item.value)}
            onKeyDown={handleKeyDown}
          >
            {item.iconClass && <i className={item.iconClass} />}
            <span>{item.label}</span>
          </button>
        );
      })}
      <div
        className="rubber-segment__thumb"
        aria-hidden="true"
        style={{
          clipPath: clip.ready
            ? `inset(0 ${clip.right}px 0 ${clip.left}px round ${thumbRadius}px)`
            : 'inset(0 100% 0 0)',
          transition: 'clip-path 240ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      >
        {items.map((item) => (
          <span key={item.value} className="rubber-segment__item rubber-segment__copy">
            {item.iconClass && <i className={item.iconClass} />}
            <span>{item.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
