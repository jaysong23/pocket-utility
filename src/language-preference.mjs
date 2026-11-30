const supported = ['ko', 'en', 'ja'];
export const languageKey = 'pocket-language';
export function preferredLanguage(saved, languages = []) {
  if (supported.includes(saved)) return saved;
  for (const value of languages) {
    const code = String(value).toLowerCase().split(/[-_]/)[0];
    if (supported.includes(code)) return code;
  }
  return 'en';
}
export function rememberLanguage(language) {
  if (!supported.includes(language)) return;
  try { localStorage.setItem(languageKey, language); } catch {}
}
export function suggestedLanguage(currentLang = 'ko') {
  if (currentLang !== 'ko') return null;
  let saved;
  try { saved = localStorage.getItem(languageKey); } catch {}
  if (supported.includes(saved)) return null;
  const detected = preferredLanguage(null, typeof navigator !== 'undefined' ? (navigator.languages?.length ? navigator.languages : [navigator.language]) : []);
  return detected === 'en' || detected === 'ja' ? detected : null;
}
// Keep "/" fixed as canonical Korean so search engines and direct links stay consistent.
export function applyInitialLanguage() {
  const base = document.querySelector('meta[name="site-base"]')?.content || '/';
  const path = location.pathname.startsWith(base) ? location.pathname.slice(base.length) : '';
  const seg = path.split('/')[0];
  document.documentElement.lang = ['en', 'ja'].includes(seg) ? seg : 'ko';
}
