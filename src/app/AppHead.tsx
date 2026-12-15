import type { ReactNode } from 'react'
import { Icon } from '../split'
import { appCopy } from './copy'
import { Logo } from './Logo'
import { savedLang, useLang } from './lang'

/*
  Two rows, the same in every Ellenial app (Ellen, 8–15 Dec 2026): icon, "Ellenial" and Split on top with a
  thin line under it; then ☰ settings first, Back on inner screens, and the screen's own buttons on the right.
  Settings is the shared sheet from public/ellenial-settings.js: language first, then theme, then (in a room)
  the room's own things. Split has no "?" yet.
*/

type SettingsApi = {
  button: (o: { label: string; onclick: () => void }) => HTMLElement
  open: (o: unknown) => { close: () => void }
}
const api = () => (window as unknown as { EllenialSettings?: SettingsApi }).EllenialSettings

export type RoomItem = { label: string; onclick: () => void }

export function AppHead({ onBack, right, roomItems }: { onBack?: () => void; right?: ReactNode; roomItems?: RoomItem[] }) {
  const { setLang } = useLang()
  const s = appCopy.settings
  function openSettings() {
    const a = api()
    if (!a) return
    a.open({
      title: s.title, done: s.done, close: s.close, saved: s.saved,
      lang: { label: appCopy.language, labels: s.langLabels, hint: s.hint, get: () => savedLang() ?? 'auto', set: setLang },
      theme: { label: appCopy.theme.label, hint: s.hint, labels: { auto: appCopy.theme.auto, light: appCopy.theme.light, dark: appCopy.theme.dark } },
      extra: roomItems?.length ? { label: s.room, items: roomItems } : undefined,
    })
  }
  return (
    <header className="app-head">
      <div className="es-row1"><Logo /></div>
      <div className="es-row2">
        <button type="button" className="es-menu" aria-haspopup="dialog" aria-label={s.title} onClick={openSettings}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        {onBack ? <button type="button" className="sp-icon-btn app-back" onClick={onBack} aria-label={appCopy.common.back}><Icon name="back" /></button> : null}
        <span className="es-push" />
        {right}
      </div>
    </header>
  )
}
