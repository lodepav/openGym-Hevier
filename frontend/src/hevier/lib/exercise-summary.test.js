import { describe, it, expect } from 'vitest'
import { exerciseSummary, inRange } from './exercise-summary.js'
import { EXDB, isAssisted } from '../../lib/exercises.js'
import { modeOf } from '../../lib/history.js'
import { estimate1RM } from '../../lib/onerm.js'
import { workoutRecords } from './records.js'

const BENCH = EXDB.find(e => /barbell bench press/i.test(e.n) && modeOf({ id: e.id }) === 'reps').id
const ASSIST = EXDB.find(e => isAssisted(e.id))?.id
const day = d => new Date(d + 'T18:00:00').getTime()
const W = (id, d, sets, ex = BENCH) => ({ id, d, start: day(d), end: day(d) + 3600000, entries: [{ id: ex, sets }] })
const S = workouts => ({ unit: 'kg', workouts, exWeights: {}, dbLoad: {} })
const set = (w, r, extra = {}) => ({ w, r, done: true, ...extra })

describe('hevier exercise summary', () => {
  const log = [
    W('a', '2026-06-01', [set(40, 10, { warmup: true }), set(60, 8), set(60, 8)]),
    W('b', '2026-09-01', [set(70, 5), set(62.5, 10)]),
    W('c', '2026-10-10', [set(70, 3), set(65, 8)]),
  ]

  it('takes upstream’s heaviest and 1RM, and adds set and session volume', () => {
    const s = exerciseSummary(S(log), BENCH)
    expect(s.metric).toBe('weight')
    expect(s.total).toBe(3)
    expect(s.sessions.map(x => x.id)).toEqual(['c', 'b', 'a'])
    expect(s.records.best).toEqual({ v: 70, d: '2026-09-01' })
    expect(s.records.e1rm.d).toBe('2026-09-01')
    expect(s.records.setVol).toEqual({ v: 625, w: 62.5, r: 10, d: '2026-09-01' })
    expect(s.records.sessionVol).toMatchObject({ v: 975, d: '2026-09-01' })
    expect(s.series.main.map(p => p.y)).toEqual([60, 70, 70])
    expect(s.series.setVol.map(p => p.y)).toEqual([480, 625, 520])
  })

  it('warm-ups never count in the session volume, even with upstream’s switch on (D51)', () => {
    // Session a with its 40 × 10 warm-up would read 1360 and beat b's 975.
    expect(exerciseSummary({ ...S(log), volumeWarmups: true }, BENCH).records.sessionVol).toMatchObject({ v: 975, d: '2026-09-01' })
  })

  it('the best 1RM is the profile’s formula, the set’s RIR read in (D51)', () => {
    const s = exerciseSummary({ ...S(log), oneRmFormula: 'brzycki' }, BENCH)
    expect(s.records.e1rm).toEqual({ v: estimate1RM(62.5, 10, 'brzycki'), d: '2026-09-01' })
    const rir = exerciseSummary({ ...S([W('r', '2026-09-01', [set(100, 5, { rir: 2 })])]), oneRmFormula: 'brzycki' }, BENCH)
    expect(rir.records.e1rm.v).toBe(estimate1RM(100, 5, 'brzycki', 2))
  })

  it('the chart’s 1RM curve is in the profile’s formula too: its top is the Best 1RM tile', () => {
    const s = exerciseSummary({ ...S(log), oneRmFormula: 'brzycki' }, BENCH)
    expect(s.series.e1rm.map(p => p.y)).toEqual([estimate1RM(60, 8, 'brzycki'), estimate1RM(62.5, 10, 'brzycki'), estimate1RM(65, 8, 'brzycki')])
    expect(Math.max(...s.series.e1rm.map(p => p.y))).toBe(s.records.e1rm.v)
  })

  it('its records equal records.js’s for the same log', () => {
    const last = W('c', '2026-10-10', [set(75, 5), set(65, 10)])
    const st = { ...S([...log.slice(0, 2), last]), volumeWarmups: true, oneRmFormula: 'brzycki' }
    const recs = Object.fromEntries(workoutRecords(st, last).map(r => [r.kind, r.v]))
    const s = exerciseSummary(st, BENCH)
    expect(recs).toEqual({ weight: s.records.best.v, e1rm: s.records.e1rm.v, setVol: s.records.setVol.v, sessionVol: s.records.sessionVol.v })
  })

  it('reads a per-side set one side at a time, as the records do', () => {
    const side = (w, r) => ({ r: 2 * r, done: true, sides: { L: { w, r, done: true }, R: { w, r, done: true } } })
    const s = exerciseSummary(S([W('p', '2026-09-16', [side(28, 11), side(20, 10)])]), BENCH)
    expect(s.records.setVol).toMatchObject({ v: 308, w: 28, r: 11 })
    expect(s.reps).toEqual([{ r: 11, w: 28, d: '2026-09-16' }])
  })

  it('lists the heaviest weight for each rep count, warm-ups left out', () => {
    // 3 reps at 70 kg is no record: 5 reps were done at 70 kg too.
    expect(exerciseSummary(S(log), BENCH).reps).toEqual([
      { r: 5, w: 70, d: '2026-09-01' },
      { r: 8, w: 65, d: '2026-10-10' },
      { r: 10, w: 62.5, d: '2026-09-01' },
    ])
  })

  it('drops a rep count that a higher rep count lifted as heavy or heavier', () => {
    const s = exerciseSummary(S([W('a', '2026-10-01', [set(57, 4), set(75.8, 5), set(57, 6), set(57, 8),
      set(49.2, 10), set(40, 12), set(33, 16)])]), BENCH)
    expect(s.reps.map(x => [x.r, x.w])).toEqual([[5, 75.8], [8, 57], [10, 49.2], [12, 40], [16, 33]])
  })

  it('an assistance machine keeps a rep count only if it took less help than every higher one', () => {
    if (!ASSIST) return
    const s = exerciseSummary(S([W('a', '2026-10-01', [set(30, 5), set(20, 8), set(25, 10)], ASSIST)]), ASSIST)
    expect(s.reps.map(x => [x.r, x.w])).toEqual([[8, 20], [10, 25]])
  })

  it('an assistance machine has no tonnage, and its record is the least help', () => {
    if (!ASSIST) return
    const s = exerciseSummary(S([W('a', '2026-10-01', [set(30, 8)], ASSIST), W('b', '2026-10-08', [set(20, 8)], ASSIST)]), ASSIST)
    expect(s.records.setVol).toBeNull()
    expect(s.records.sessionVol).toBeNull()
    expect(s.reps).toEqual([{ r: 8, w: 20, d: '2026-10-08' }])
  })

  it('an empty log has no records, and ranges cut the series', () => {
    const s = exerciseSummary(S([]), BENCH)
    expect(s.total).toBe(0)
    expect(Object.values(s.records).every(v => v === null)).toBe(true)
    const pts = exerciseSummary(S(log), BENCH).series.main
    expect(inRange(pts, '3m', day('2026-10-16')).length).toBe(2)
    expect(inRange(pts, 'all', day('2026-10-16')).length).toBe(3)
  })
})
