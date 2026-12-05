// Home's rotation line names the day the Calendar shows next (D124). Upstream's queueView knows
// nothing of a day planned for a session the pass already did, so it named a later session
// while the Calendar showed the planned one; here the line reads the days themselves.
import { effectiveRoutineIds } from '../../lib/history.js'
import { queueNext } from '../../lib/queue.js'
import { workoutsOn } from '../../lib/backfill.js'
import { isoOf } from '../../lib/format.js'
import { fmtDate } from './dates.js'
import { t } from '../../lib/i18n.js'

const AHEAD = 28  // days looked at; past four weeks upstream's line stays

// The rotation's session upstream floats on `iso` (today, or a waiting pass's first day), unless it is pinned there.
function floatingOn(S, iso, today) {
  const q = queueNext(S, iso, today)
  return q && S.dayPlan?.[iso] !== q ? q : null
}

/** What the Calendar has planned on `iso` as of `today`: a day picked for a routine or the weekday's own
 *  routines, without the rotation's session floating there (D153). */
function plannedOn(S, iso, today) {
  const floating = floatingOn(S, iso, today)
  return effectiveRoutineIds(S, iso, today).filter(id => id !== floating)
}

// The untrained days from `today` on, within the horizon: [{ i, iso }].
function openDays(S, today) {
  const days = []
  for (let i = 0; i < AHEAD; i++) {
    const d = new Date(today + 'T12:00:00')
    d.setDate(d.getDate() + i)
    const iso = isoOf(d)
    if (!workoutsOn(S, iso).length) days.push({ i, iso })
  }
  return days
}

/** The next session, `{ iso, ids }` or null: the first day from `today` on, with nothing logged, that the
 *  Calendar has a plan for, without the rotation's session (D153); with none planned in four weeks, the
 *  first day the rotation gives one. */
export function nextPlanned(S, today) {
  const days = openDays(S, today)
  const planned = days.find(({ iso }) => plannedOn(S, iso, today).length)
  // A later day as of itself: upstream's queue answers only for its own today, so once today is
  // trained or rested the rotation's next session would show nowhere until midnight.
  if (planned) return { iso: planned.iso, ids: plannedOn(S, planned.iso, planned.i ? planned.iso : today) }
  for (const { i, iso } of days) {
    const ids = effectiveRoutineIds(S, iso, i ? iso : today)
    if (ids.length) return { iso, ids }
  }
  return null
}

/** A day's routine ids as the Calendar and the week strip show them (D153): effectiveRoutineIds', less
 *  the rotation's floating session while any day within the horizon has a plan. */
export function shownRoutineIds(S, iso, today) {
  const ids = effectiveRoutineIds(S, iso, today)
  const floating = floatingOn(S, iso, today)
  if (!floating || !openDays(S, today).some(d => plannedOn(S, d.iso, today).length)) return ids
  return ids.filter(id => id !== floating)
}

/** QueueRow's status line (seam S66), or null to keep upstream's: a complete or waiting round keeps it. */
export function queueStatus(S, today, v) {
  if (!v || v.complete || v.waiting) return null
  const day = nextPlanned(S, today)
  if (!day) return null
  const names = day.ids.map(id => S.routines.find(r => r.id === id)?.name ?? id).join(' + ')
  return day.iso === today ? t('Next: {0}, today', names) : t('Next: {0}', names + ' · ' + fmtDate(day.iso, true))
}
