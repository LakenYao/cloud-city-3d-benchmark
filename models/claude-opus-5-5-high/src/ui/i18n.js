import { ZH, TEXT, RULES } from './zh.js';

/**
 * English is the source language: strings in the code double as dictionary keys, so nothing
 * outside the interface needs to know that a second language exists. The inline script in
 * index.html picks the language before first paint and records it on <html lang>.
 */
const listeners = new Set();
/** Strings that were shown in Chinese mode without a translation. Read by the checks. */
export const missing = new Set();

let zh = document.documentElement.lang.startsWith('zh');
export const isZh = () => zh;

/** Translates a short string: an exact entry first, then a pattern such as "12.5 m". */
export function tr(en) {
  if (!zh) return en;
  const s = String(en);
  if (Object.hasOwn(ZH, s)) return ZH[s];
  for (const [re, to] of RULES) { const m = re.exec(s); if (m) return typeof to === 'function' ? to(m, tr) : s.replace(re, to); }
  if (/[A-Za-z]{2,}/.test(s)) missing.add(s);
  return s;
}
/** A measured fact. The same English word can need different Chinese under different labels. */
export const trFact = (label, value) => (zh && Object.hasOwn(ZH, `${label}|${value}`) ? ZH[`${label}|${value}`] : tr(value));
/** Long descriptions are looked up by the id of the thing they describe. */
export function trText(id, en) {
  if (!zh) return en;
  if (!Object.hasOwn(TEXT, id)) { missing.add(`text:${id}`); return en; }
  return TEXT[id];
}

export const onLanguage = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export function setLanguage(lang) {
  zh = lang === 'zh';
  try { localStorage.setItem('city-language', lang); } catch { /* private windows may refuse storage */ }
  // Keep an explicit ?lang= in step, or the next reload would undo the choice.
  const u = new URL(location.href);
  if (u.searchParams.has('lang')) { u.searchParams.set('lang', lang); history.replaceState(null, '', u); }
  applyPage();
  for (const f of listeners) f(lang);
}
/** The parts of the page that sit outside the interface itself. */
export function applyPage() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title = tr('The City Above the Clouds');
  document.querySelector('meta[name=description]').content = tr('A living clockwork city, held above the weather by its engine.');
  document.getElementById('view').setAttribute('aria-label', tr('The floating city. Drag to look around.'));
}
