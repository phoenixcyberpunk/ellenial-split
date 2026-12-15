import { createContext, useContext } from 'react'

/*
  English or Swedish, the same way as ellenial maps: the phone's language decides (Swedish if any
  of its languages is Swedish), unless the person picks one in the footer or the room's More sheet.
  The pick is saved on this phone only.
*/

export type Lang = 'en' | 'sv'
const KEY = 'ellenial-split:lang'

export function initialLang(): Lang {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (saved === 'en' || saved === 'sv') return saved
  } catch { /* private mode or bad value: fall through */ }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en']
  return langs.some((l) => /^sv\b/i.test(l)) ? 'sv' : 'en'
}

/** The language saved on this phone, or null when it follows the phone ("Auto" in Settings). */
export function savedLang(): Lang | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return v === 'en' || v === 'sv' ? v : null
  } catch { return null }
}

/** Back to Auto: forget the saved choice, so the phone's language decides again. */
export function clearLang() {
  try { localStorage.removeItem(KEY) } catch { /* private mode: fine */ }
}

export function saveLang(lang: Lang) {
  try { localStorage.setItem(KEY, JSON.stringify(lang)) } catch { /* private mode: fine */ }
}

export const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang | 'auto') => void }>({ lang: 'en', setLang: () => {} })
export const useLang = () => useContext(LangCtx)
