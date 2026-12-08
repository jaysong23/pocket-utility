import { getLanguage } from './i18n.mjs';

const CATEGORY_MAP = {
  '이미지': 'images',
  '날짜·시간': 'date_time',
  '텍스트·경로': 'text_paths',
  '계산·변환': 'calculators'
};

const ALLOWED_META_KEYS = new Set([
  'output_format',
  'input_mode',
  'file_count',
  'from_unit',
  'to_unit',
  'dpi',
  'category',
  'source',
  'style'
]);

let lastViewKey = '';

function pushEvent(payload) {
  if (typeof window === 'undefined') return null;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    return payload;
  } catch {
    return null;
  }
}

export function resetAnalyticsState() {
  lastViewKey = '';
}

export function trackToolView(toolId, category = '', language = getLanguage()) {
  if (!toolId || typeof window === 'undefined') return null;
  const pagePath = window.location?.pathname || '/';
  const key = `${toolId}|${language}|${pagePath}`;
  if (key === lastViewKey) return null;
  lastViewKey = key;
  return pushEvent({
    event: 'tool_view',
    tool_id: String(toolId),
    tool_category: CATEGORY_MAP[category] || String(category || ''),
    language: ['ko', 'en', 'ja'].includes(language) ? language : 'ko',
    page_path: pagePath
  });
}

export function trackToolUse(toolId, action, meta = {}) {
  if (!toolId || !action || typeof window === 'undefined') return null;
  const clean = {
    event: 'tool_use',
    tool_id: String(toolId),
    action: String(action),
    language: getLanguage()
  };
  if (meta && typeof meta === 'object') {
    for (const [k, v] of Object.entries(meta)) {
      if (!ALLOWED_META_KEYS.has(k)) continue;
      if (typeof v === 'string' && v.length <= 64) clean[k] = v;
      else if (typeof v === 'number' && Number.isFinite(v)) clean[k] = v;
    }
  }
  return pushEvent(clean);
}
