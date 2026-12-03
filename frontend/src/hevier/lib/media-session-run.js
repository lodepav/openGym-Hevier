// [hevier] The music card's bridge (hevier/DECISIONS.md D152) to HevierMediaSessionPlugin.java:
// what plays on the phone and its controls, Android only; on the web and iPhone every call is a
// no-op. The switch is kept on this device (localStorage), not in S: notification access is given
// per phone.
import { MOBILE, isAndroid } from '../../lib/mobile.js'
import { mergeMedia } from './media-session.js'

export const MUSIC_KEY = 'hevier_music_card'

export const musicOn = () => { try { return localStorage.getItem(MUSIC_KEY) === '1' } catch { return false } }
export const setMusicOn = v => { try { v ? localStorage.setItem(MUSIC_KEY, '1') : localStorage.removeItem(MUSIC_KEY) } catch { /* private mode */ } }

// `{ M }`, or null off Android; wrapped for the same reason as hr-strap-run.js's plugin().
let pluginP = null
export async function plugin() {
  if (!MOBILE || !(await isAndroid())) return null
  if (!pluginP) pluginP = import('@capacitor/core').then(({ registerPlugin }) => ({ M: registerPlugin('HevierMediaSession') }))
  return pluginP
}

/** Whether notification access is given; null off Android. */
export async function accessGranted() {
  const { M } = (await plugin()) || {}
  if (!M) return null
  return M.isAccessGranted().then(r => !!r?.granted).catch(() => false)
}

export async function openAccess() {
  const { M } = (await plugin()) || {}
  await M?.openAccessSettings().catch(() => {})
}

/** Calls `cb` whenever the app comes back to the front (from Android's settings, say). */
export function onResume(cb) {
  if (!MOBILE) return () => {}
  let sub = null, gone = false
  import('@capacitor/app').then(({ App }) => App.addListener('appStateChange', ({ isActive }) => { if (isActive) cb() }))
    .then(h => { if (gone) h?.remove?.(); else sub = h }).catch(() => {})
  return () => { gone = true; sub?.remove?.() }
}

/** Listens while the returned stop is not called: `cb({ granted, media })` on every change, media
 *  null when nothing plays. The plugin re-checks access each time the app comes back. */
export function listen(cb) {
  let gone = false, sub = null, last = null
  const tell = ({ granted, media }) => { last = granted ? mergeMedia(last, media || null) : null; if (!gone) cb({ granted: !!granted, media: last }) }
  ;(async () => {
    const { M } = (await plugin()) || {}
    if (!M || gone) return
    sub = await M.addListener('media', tell).catch(() => null)
    if (gone) { sub?.remove?.(); return }
    const r = await M.start().catch(() => null)
    if (r) tell(r)
    if (gone) M.stop().catch(() => {})
  })()
  return () => {
    if (gone) return
    gone = true
    sub?.remove?.()
    plugin().then(p => p?.M.stop()).catch(() => {})
  }
}

/** 'playPause' · 'previous' · 'next' */
export async function control(what) {
  const { M } = (await plugin()) || {}
  await M?.[what]?.().catch(() => {})
}
