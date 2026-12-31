import { useEffect, useState } from 'react';

function getThemeState() {
  if (typeof document === 'undefined') {
    return { themeStyle: 'original', mode: 'light' };
  }
  const root = document.documentElement;
  let themeStyle = root.getAttribute('data-theme-style');
  let mode = root.getAttribute('data-theme');

  if (!themeStyle || !mode) {
    try {
      const stored = JSON.parse(localStorage.getItem('pathfolio_theme_config') || '{}');
      themeStyle = themeStyle || stored.themeStyle || 'paper';
      mode = mode || stored.mode || 'light';
    } catch {
      themeStyle = themeStyle || 'paper';
      mode = mode || 'light';
    }
  }

  return { themeStyle, mode };
}

function getLogoAsset() {
  const { themeStyle, mode } = getThemeState();
  const isDark = mode === 'dark';
  if (themeStyle === 'paper') {
    return {
      src: isDark ? '/brand/margvia-logo-paper-dark.png' : '/brand/margvia-logo-paper.png',
      aspectRatio: 1520 / 512,
    };
  }
  return {
    src: isDark ? '/brand/margvia-logo-dark.svg' : '/brand/margvia-logo-light.svg',
    aspectRatio: 448 / 128,
  };
}

export default function Logo({ height = 40, className = '', style = {} }) {
  const [asset, setAsset] = useState(getLogoAsset);

  useEffect(() => {
    setAsset(getLogoAsset());
    const observer = new MutationObserver(() => {
      setAsset(getLogoAsset());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-theme-style'],
    });
    return () => observer.disconnect();
  }, []);

  const width = Math.round(height * asset.aspectRatio);

  return (
    <img
      src={asset.src}
      alt="Margvia"
      width={width}
      height={height}
      className={className}
      style={{
        height: `${height}px`,
        width: 'auto',
        maxWidth: '100%',
        display: 'block',
        objectFit: 'contain',
        ...style,
      }}
    />
  );
}
