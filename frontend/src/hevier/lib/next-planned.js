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

/** What the Calendar has planned on `iso` as of `today`: a day picked for a routine or the weekday's own
 *  routines, without the rotation's session floating there (D152). Upstream's queue floats only on one day. */
function plannedOn(S, iso, today) {
  const q = queueNext(S, iso, today)
  const floating = q && S.dayPlan?.[iso] !== q ? q : null
  return effectiveRoutineIds(S, iso, today).filter(id => id !== floating)
}

/** The next session, `{ iso, ids }` or null: the first day from `today` on, with nothing logged, that the
 *  Calendar has a plan for (D152); with none planned in four weeks, the first day the rotation gives one. */
export function nextPlanned(S, today) {
  const days = []
  for (let i = 0; i < AHEAD; i++) {
    const d = new Date(today + 'T12:00:00')
    d.setDate(d.getDate() + i)
    const iso = isoOf(d)
    if (!workoutsOn(S, iso).length) days.push({ i, iso })
  }
  // A later day as of itself: upstream's queue answers only for its own today, so once today is
  // trained or rested the rotation's next session would show nowhere until midnight.
  const idsOn = ({ i, iso }) => effectiveRoutineIds(S, iso, i ? iso : today)
  const planned = days.find(({ iso }) => plannedOn(S, iso, today).length)
  if (planned) return { iso: planned.iso, ids: idsOn(planned) }
  for (const day of days) {
    const ids = idsOn(day)
    if (ids.length) return { iso: day.iso, ids }
  }
  return null
}

/** QueueRow's status line (seam S66), or null to keep upstream's: a complete or waiting round keeps it. */
export function queueStatus(S, today, v) {
  if (!v || v.complete || v.waiting) return null
  const day = nextPlanned(S, today)
  if (!day) return null
  const names = day.ids.map(id => S.routines.find(r => r.id === id)?.name ?? id).join(' + ')
  return day.iso === today ? t('Next: {0}, today', names) : t('Next: {0}', names + ' · ' + fmtDate(day.iso, true))
}
