// The Today tab (hevier/DECISIONS.md D134): the sets the next session opens with, the week as seven
// days and the round's progress. views/Today.jsx draws them; the next day itself is next-planned.js's.
import { nextSession } from './next-plan.js'
import { setRuns } from './set-text.js'
import { isSideSet } from '../../lib/workout-model.js'
import { planTitle, workoutsByDay } from './calendar.js'
import { nextPlanned } from './next-planned.js'
import { pinOn } from './plan-pins.js'
import { queueOf, queueView, weekTally } from '../../lib/queue.js'
import { fmtNum, isoOf, startOfWeek, weekStartOf } from '../../lib/format.js'
import { shownWeight, exUnitOf } from '../../lib/ex-unit.js'
import { tn } from '../../lib/i18n.js'

// One work row as text: "60 kg × 8", "× 12" on body weight, "45 s", "20 min".
function rowText(row, unit) {
  if (row.text) return row.text
  if (row.min != null) return row.min + ' min'
  const w = row.w > 0 ? fmtNum(row.w) + ' ' + unit + ' × ' : ''
  if (row.sec != null) return w + row.sec + ' s'
  return (w || '× ') + row.reps
}

/** A routine exercise's work sets as one line, set-text.js's setRuns: each run with its count in
 *  words, "3 sets · 60 kg × 8", "2 sets · 80 kg × 8, 80 kg × 7", "3 sets · × 10" on body weight;
 *  "3 × 60 × 8" read as three numbers multiplied (the critique, 2026-11-21). */
export const setsText = (rows, unit) => setRuns(rows.filter(row => row.kind === 'work').map(row => rowText(row, unit)),
  (n, v) => tn('{0} set', '{0} sets', n) + (v.startsWith('× ') ? ' ' : ' · ') + v)   // "4 sets × 8", not "4 sets · × 8"

// One set as it opens, as setsText reads it, weights through `show` (the exercise's own unit, D41): a per-side set "40 × 8/7", a hold on each side "45/40 s".
function openedRow(set, show, unit) {
  const [row, R] = set.rows
  const kind = set.kind === 'work' ? 'work' : 'warm'
  const w = x => (x.w > 0 ? fmtNum(show(x.w)) + ' ' + unit + ' × ' : '')
  const two = (a, b) => (a === b ? String(a) : a + '/' + b)
  if (isSideSet(row)) {
    const { L, R: r } = row.sides
    return { kind, text: L.w === r.w ? (w(L) || '× ') + two(L.r, r.r) : `${w(L)}${L.r} / ${w(r)}${r.r}` }
  }
  if (R) return { kind, text: w(row) + two(row.sec, R.sec) + ' s' }
  return { kind, w: row.w > 0 ? show(row.w) : row.w, reps: row.r, sec: row.sec, min: row.min }
}

/** The exercises of the routines `ids`, in order, each with the sets it opens with, the plan
 *  included (D128, the routine's page shows the same): [{ key, id, sets }]. */
export function sessionSets(S, ids) {
  return (ids || []).flatMap(rid => nextSession(S, rid).map(x =>
    ({ key: rid + ':' + x.idx, id: x.id, sets: setsText(x.sets.map(set => openedRow(set, w => shownWeight(S, x.id, w), exUnitOf(S, x.id))), exUnitOf(S, x.id)) })))
}

/** The names without the words that several of them start with ("Plan Upper A", "Plan Lower A", "Cardio":
 *  "Upper A", "Lower A", "Cardio") and the word they all end with ("Leg Day": "Leg"), so a narrow day cell
 *  shows what tells the days apart. A group of names is left alone when that would empty one of them. */
export function shortNames(names) {
  const groups = {}
  for (const n of new Set(names.filter(Boolean))) (groups[n.split(' ')[0]] ||= []).push(n.split(' '))
  const cut = {}
  for (const [first, used] of Object.entries(groups)) {
    let k = 0
    while (used.length > 1 && used.every(w => w.length > k + 1 && w[k] === used[0][k])) k++
    cut[first] = k
  }
  const front = names.map(n => (n && cut[n.split(' ')[0]] ? n.split(' ').slice(cut[n.split(' ')[0]]).join(' ') : n))
  // Then the word they all end with, "Leg Day" and "Push Day" as "Leg" and "Push" (the critique,
  // 2026-11-20); a one-letter or number tag ("Upper A") tells variants apart, so it stays.
  const words = [...new Set(front.filter(Boolean))].map(n => n.split(' '))
  const last = words[0]?.at(-1)
  const drop = last && last.length > 1 && !/^\d+$/.test(last) && words.every(w => w.length > 1 && w.at(-1) === last)
  return drop ? front.map(n => (n ? n.split(' ').slice(0, -1).join(' ') : n)) : front
}

// A past untrained day weekTally counts as planned (a rotation's session moves on instead; the seventh critique, 2026-11-22).
function missedName(S, iso, wd, today) {
  const ov = S.dayPlan?.[iso]
  if (ov === 'rest') return ''
  // A routine the Calendar planned on the day wins over the weekly plan (D153), unless it was trained elsewhere.
  const planned = ov && S.routines.find(r => r.id === ov)
  if (planned) return pinOn(S, iso, ov, today) === 'done' ? '' : planned.name || ''
  const q = queueOf(S)
  const queued = id => !!(q && today >= q.startsOn && S.queue.ids.includes(id))
  const id = [].concat(S.week?.[wd] || []).find(x => !queued(x) && S.routines.some(r => r.id === x))
  return id ? S.routines.find(r => r.id === id).name || '' : ''
}

/**
 * This week as seven days from the profile's first weekday: [{ iso, day, kind, name, next }].
 * `kind` is 'done' (trained), 'plan' (a routine planned from today on, `name` its first),
 * 'missed' (a past day the weekly plan gave `name`, not trained), 'rest' (today with nothing)
 * or ''. `next` marks the day the next session is on. On the week's last day the seven roll on
 * by one, so tomorrow is in them (the tenth critique, 2026-11-22: a strip of past days only).
 */
export function weekStrip(S, today) {
  const byDay = workoutsByDay(S.workouts)
  const next = nextPlanned(S, today)?.iso
  const start = startOfWeek(today, weekStartOf(S))
  const end = new Date(start)
  end.setDate(start.getDate() + 6)
  const from = isoOf(end) === today ? 1 : 0
  const days = Array.from({ length: 7 }, (_, k) => {
    const d = new Date(start)
    d.setDate(start.getDate() + from + k)
    const iso = isoOf(d)
    const missed = !byDay[iso] && iso < today ? missedName(S, iso, d.getDay(), today) : ''
    const name = byDay[iso] ? '' : missed || planTitle(S, iso, byDay, today)
    const kind = byDay[iso] ? 'done' : missed ? 'missed' : name ? 'plan' : iso === today ? 'rest' : ''
    return { iso, day: d.getDay(), kind, name, next: iso === next }
  })
  const short = shortNames(days.map(d => d.name))
  return days.map((d, i) => ({ ...d, short: short[i] }))
}

/** The round's progress, `{ done, of, round }`: a rotation's (or a coach week's) round while it
 *  runs, else this week's workouts against the planned days; null with nothing planned. */
export function roundOf(S, today) {
  const v = queueView(S, today)
  if (v && !v.waiting) return { done: v.items.length - v.remaining.length, of: v.items.length, round: true }
  const { done, planned } = weekTally(S, today)
  return planned ? { done, of: planned, round: false } : null
}
