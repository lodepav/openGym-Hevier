// [hevier] The music card on the heart rate page (hevier/DECISIONS.md D152): what the native
// plugin reports (HevierMediaSessionPlugin.java), turned into what the card draws. Pure.

/** The new report with the icon and cover art kept from the last one: the plugin sends each
 *  only when it changes (another app, another cover). null when nothing plays. */
export function mergeMedia(prev, next) {
  if (!next) return null
  const m = { ...next }
  if (!('icon' in m)) m.icon = prev && prev.pkg === m.pkg ? prev.icon || null : null
  if (!('art' in m)) m.art = prev && prev.artKey === m.artKey && m.artKey ? prev.art || null : null
  return m
}

/** Where playback is at `now`, in ms: the reported position, moved on by the time since while it plays. */
export function positionAt(m, now) {
  if (!m) return 0
  const pos = Number(m.position) || 0
  const moved = m.playing && m.speed > 0 && m.at ? pos + Math.max(0, now - m.at) * m.speed : pos
  return m.duration > 0 ? Math.min(moved, m.duration) : moved
}

/** The share played, 0 to 1, or null when the length is unknown (a live stream). */
export function progressAt(m, now) {
  if (!m || !(m.duration > 0)) return null
  return Math.max(0, Math.min(1, positionAt(m, now) / m.duration))
}

/** The line under the title: "Artist · App", either alone when the other is missing. */
export const byLine = m => [m?.artist, m?.app].filter(Boolean).join(' · ')

/** Whether the card shows: switched on, access given, and something to show. */
export const cardShown = ({ on, granted, media }) => !!(on && granted && media && media.title)
