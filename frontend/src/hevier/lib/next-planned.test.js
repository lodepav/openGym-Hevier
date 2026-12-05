import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { queueStatus, nextPlanned, shownRoutineIds } from './next-planned.js'
import { pinOn } from './plan-pins.js'
import { hooks } from '../hooks.js'
import { queueView } from '../../lib/queue.js'
import { fmtDate } from '../../lib/format.js'
import { routineWhen } from './routine-when.js'

// The user's case (synthetic): a six-session pass begun Mon 2 Nov, Upper A and Lower A done
// Sat 14 and Sun 15 Nov, today Mon 16 Nov, the rest planned day by day from Tue 17.
const ids = ['ua', 'la', 'ub', 'lb', 'uc', 'lc']
const routines = ids.map(id => ({ id, name: 'TBJP ' + id.toUpperCase() }))
const TODAY = '2026-11-16'
const w = (id, d) => ({ id: 'w-' + id + d, d, start: Date.parse(d + 'T10:00:00'), routineIds: [id], routineId: id, name: id, entries: [] })
const plan = { '2026-11-17': 'ua', '2026-11-18': 'la', '2026-11-20': 'ub', '2026-11-21': 'lb', '2026-11-23': 'uc', '2026-11-24': 'lc' }
const S = (over = {}) => ({
  routines, week: {}, dayPlan: { ...plan },
  workouts: [w('ua', '2026-11-14'), w('la', '2026-11-15')],
  queue: { ids, since: Date.parse('2026-11-02T08:00:00'), startsOn: '2026-11-02', label: 'TBJP', rotationId: 'r1' },
  rotation: { id: 'r1', sequence: ids, label: 'TBJP' },
  ...over,
})
const status = (s, today = TODAY) => queueStatus(s, today, queueView(s, today))

beforeEach(() => { hooks.pinOn = pinOn })
afterEach(() => { hooks.pinOn = null })

describe("Home's rotation line names the Calendar's next day (S66, D124)", () => {
  it('names the planned Upper A on Tuesday, not the Upper B upstream picks', () => {
    expect(nextPlanned(S(), TODAY)).toEqual({ iso: '2026-11-17', ids: ['ua'] })
    expect(status(S())).toBe('Next: TBJP UA · ' + fmtDate('2026-11-17', true))
  })

  it('a session floating on today says today when nothing is planned (D153)', () => {
    expect(status(S({ dayPlan: {} }))).toBe('Next: TBJP UB, today')
  })

  it('a planned day wins over the rotation floating on a free day before it (D153)', () => {
    const { '2026-11-24': _, ...rest } = plan
    expect(status(S({ dayPlan: rest }))).toBe('Next: TBJP UA · ' + fmtDate('2026-11-17', true))
    // The owner's case: today trained, Torso A unplanned, the rest planned from Tuesday on.
    const trained = [w('ua', '2026-11-14'), w('la', '2026-11-15'), w('ub', TODAY)]
    const later = { '2026-11-19': 'lb', '2026-11-20': 'uc' }
    expect(nextPlanned(S({ dayPlan: later, workouts: trained }), TODAY)).toEqual({ iso: '2026-11-19', ids: ['lb'] })
  })

  it('a weekday plan counts as planned, a rest override does not (D153)', () => {
    const s = S({ dayPlan: { [TODAY]: 'rest' }, week: { 4: ['core'] }, routines: [...routines, { id: 'core', name: 'Core' }] })
    // Thursday's own routine alone: the rotation's session shows only with nothing planned.
    expect(nextPlanned(s, TODAY)).toEqual({ iso: '2026-11-19', ids: ['core'] })
  })

  it('a rest override today goes on to the next planned day', () => {
    const { '2026-11-24': _, ...rest } = plan
    expect(status(S({ dayPlan: { ...rest, [TODAY]: 'rest' } }))).toBe('Next: TBJP UA · ' + fmtDate('2026-11-17', true))
  })

  it('a day with a workout logged is passed over', () => {
    const s = S({ workouts: [w('ua', '2026-11-14'), w('la', '2026-11-15'), w('ua', '2026-11-17')] })
    expect(nextPlanned(s, '2026-11-17').iso).toBe('2026-11-18')
  })

  it('a complete or waiting round keeps upstream text', () => {
    const s = S()
    expect(queueStatus(s, TODAY, { ...queueView(s, TODAY), complete: true })).toBe(null)
    const later = S({ queue: { ...S().queue, startsOn: '2026-11-23' } })
    expect(queueView(later, TODAY).waiting).toBe(true)
    expect(status(later)).toBe(null)
  })

  it('with nothing planned and today trained, names the session the rotation gives tomorrow (G1)', () => {
    const trained = [w('ua', '2026-11-14'), w('la', '2026-11-15'), w('ub', TODAY)]
    expect(nextPlanned(S({ dayPlan: {}, workouts: trained }), TODAY)).toEqual({ iso: '2026-11-17', ids: ['lb'] })
    expect(nextPlanned(S({ dayPlan: { [TODAY]: 'rest' } }), TODAY)).toEqual({ iso: '2026-11-17', ids: ['ub'] })
  })

  it('a day planned tomorrow still wins over the rotation (G1)', () => {
    const trained = [w('ua', '2026-11-14'), w('la', '2026-11-15'), w('ub', TODAY)]
    expect(nextPlanned(S({ dayPlan: { '2026-11-17': 'lc' }, workouts: trained }), TODAY)).toEqual({ iso: '2026-11-17', ids: ['lc'] })
  })

  it('nothing planned within four weeks keeps upstream text', () => {
    const s = S({ dayPlan: { '2026-12-20': 'ub', '2026-12-21': 'lb', '2026-12-22': 'uc', '2026-12-23': 'lc' } })
    expect(status(s)).toBe(null)
  })

  it('the Calendar shows the rotation floating on today only with nothing planned (D153)', () => {
    const { '2026-11-24': _, ...rest } = plan
    expect(shownRoutineIds(S({ dayPlan: rest }), TODAY, TODAY)).toEqual([])
    expect(shownRoutineIds(S({ dayPlan: {} }), TODAY, TODAY)).toEqual(['ub'])
    expect(shownRoutineIds(S({ dayPlan: rest }), '2026-11-17', TODAY)).toEqual(['ua'])
  })

  it("the routines list reads the days as the Calendar shows them (D153)", () => {
    const { '2026-11-24': _, ...rest } = plan
    // Lower C floats on today but is planned nowhere: the list gives it no day, as the Calendar shows none.
    expect(routineWhen(S({ dayPlan: rest }), TODAY).text.get('lc')).toBe(undefined)
    expect(routineWhen(S({ dayPlan: {} }), TODAY).text.get('ub')).toBe('Today')
  })
})
