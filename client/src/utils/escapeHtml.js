export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeUrl(url) {
  if (!url || typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return trimmed;
      }
    } catch {
      return '#';
    }
  }
  return '#';
}

const VALID_HEX_COLOR = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const VALID_RGB_COLOR = /^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(\s*,\s*(0|1|0?\.\d+))?\s*\)$/;
const VALID_HSL_COLOR = /^hsla?\(\s*\d{1,3}\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%(\s*,\s*(0|1|0?\.\d+))?\s*\)$/;
const VALID_NAMED_COLOR = /^[a-zA-Z]{3,20}$/;

export function safeColor(color, fallback = '#6366f1') {
  if (!color || typeof color !== 'string') return fallback;
  const trimmed = color.trim();
  if (
    VALID_HEX_COLOR.test(trimmed) ||
    VALID_RGB_COLOR.test(trimmed) ||
    VALID_HSL_COLOR.test(trimmed) ||
    VALID_NAMED_COLOR.test(trimmed)
  ) {
    return trimmed;
  }
  return fallback;
}

export function safeFontFamily(font, fallback = 'Inter, sans-serif') {
  if (!font || typeof font !== 'string') return fallback;
  const trimmed = font.trim();
  if (/^[a-zA-Z0-9\s,'"-]{1,100}$/.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return fallback;
}

export function safeEmail(email) {
  if (!email || typeof email !== 'string') return '';
  const trimmed = email.trim();
  if (/^[^\s<>"'`\\]+@[^\s<>"'`\\]+\.[^\s<>"'`\\]+$/.test(trimmed)) {
    return trimmed;
  }
  return '';
}
