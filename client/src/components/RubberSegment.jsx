import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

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
  trackColor,
  thumbColor,
  textColor,
  activeTextColor,
  ariaLabel
}) {
  const rootRef = useRef(null);
  const itemRefs = useRef([]);
  const [thumbRect, setThumbRect] = useState({ left: inset, width: 0 });
  const sz = SIZES[size] || SIZES.md;
  const activeIdx = Math.max(0, items.findIndex(it => it.value === value));

  const measureThumb = () => {
    const root = rootRef.current;
    const btn = itemRefs.current[activeIdx];
    if (!root || !btn) return;
    const rootRect = root.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setThumbRect({
      left: Math.max(inset, btnRect.left - rootRect.left),
      width: Math.max(0, btnRect.width)
    });
  };

  useLayoutEffect(() => {
    measureThumb();
  }, [activeIdx, items.length, size]);

  useEffect(() => {
    window.addEventListener('resize', measureThumb);
    return () => window.removeEventListener('resize', measureThumb);
  }, [activeIdx, items.length]);

  const innerRadius = Math.max(4, radius - inset);

  return (
    <div
      ref={rootRef}
      className={`rubber-segment${equalSlots ? ' is-equal' : ''}`}
      role="radiogroup"
      aria-label={ariaLabel}
      style={{
        '--rs-height': `${sz.height}px`,
        '--rs-font': `${sz.font}px`,
        '--rs-pad': `${sz.pad}px`,
        '--rs-min': `${sz.min}px`,
        '--rs-radius': `${radius}px`,
        '--rs-inner-radius': `${innerRadius}px`,
        '--rs-inset': `${inset}px`,
        '--rs-track': trackColor,
        '--rs-thumb': thumbColor,
        '--rs-ink': textColor,
        '--rs-ink-active': activeTextColor
      }}
    >
      <div
        className="rs-thumb"
        aria-hidden="true"
        style={{
          transform: `translate3d(${thumbRect.left}px, 0, 0)`,
          width: `${thumbRect.width}px`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
      />
      <div className="rs-items">
        {items.map((item, idx) => {
          const isActive = item.value === value;
          return (
            <button
              key={item.value}
              ref={el => { itemRefs.current[idx] = el; }}
              type="button"
              role="radio"
              aria-checked={isActive ? 'true' : 'false'}
              className={`rs-item${isActive ? ' is-active' : ''}`}
              onClick={() => onChange && onChange(item.value)}
            >
              {item.iconClass && <i className={item.iconClass} style={{ marginRight: '0.35rem' }} />}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
