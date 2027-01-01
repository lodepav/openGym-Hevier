// @vitest-environment happy-dom
// M6: Hevy's Statistics and Measures pages, and the way back from upstream's pages under them
// (hevier/DECISIONS.md D14).
import React, { act } from 'react'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRoot } from 'react-dom/client'
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DEF, useStore } from '../../store/useStore.js'
import { useUI } from '../../store/useUI.js'
import { EXDB } from '../../lib/exercises.js'
import { todayISO, isoOf } from '../../lib/format.js'
import { hevierRoutes, HevyTabBar } from '../routes.jsx'
import { hooks } from '../hooks.js'
import { initWeighInSource } from '../lib/weigh-in-source.js'
import { shown } from '../lib/stats-layout.js'

vi.mock('../flag.js', () => ({ HEVIER: true }))
// Counted, to show which writes draw the page again (useSlicedS, the eighth review, 2026-11-22).
vi.mock('../lib/stats-layout.js', async orig => { const m = await orig(); return { ...m, shown: vi.fn(m.shown) } })
vi.mock('../../lib/sound.js', () => ({ beep: vi.fn(), vibrate: vi.fn(), alertBuzz: vi.fn(), unlock: vi.fn() }))
vi.mock('../../lib/api.js', async orig => ({ ...(await orig()), api: vi.fn(() => Promise.resolve({})), beacon: vi.fn() }))

globalThis.IS_REACT_ACT_ENVIRONMENT = true
const clone = v => JSON.parse(JSON.stringify(v))
const BENCH = EXDB.find(e => /bench press/i.test(e.n) && /barbell/i.test(e.eq || '')).id
let root, container, path, search

function Where() { const l = useLocation(); path = l.pathname; search = l.search; return null }

function render(entries, patch = {}) {
  const S = Object.assign(clone(DEF), { weighIn: false }, patch)
  useStore.setState({ S, user: null, isGuest: () => true })
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => root.render(<MemoryRouter initialEntries={entries} initialIndex={entries.length - 1}>
    <Routes>{hevierRoutes}<Route path="*" element={<div id="elsewhere" />} /></Routes><HevyTabBar /><Where />
  </MemoryRouter>))
}
const byText = (sel, text) => [...container.querySelectorAll(sel)].find(b => b.textContent.includes(text))
const tiles = () => [...container.querySelectorAll('[data-tile]')].map(x => x.dataset.tile)
const cards = () => [...container.querySelectorAll('[data-card]')].map(x => x.dataset.card)
// Calendar days, not 24-hour steps: across a clock change those land on the wrong date late in the evening.
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return isoOf(d) }
const workout = d => ({ id: 'w' + d, d, name: 'Push', start: 1, end: 3600001, vol: 960,
  entries: [{ id: BENCH, sets: [{ w: 60, r: 8, done: true }, { w: 60, r: 8, done: true }] }] })

beforeEach(() => { localStorage.clear(); useUI.setState({ sheets: [], toastMsg: '', timer: null, work: null }) })
afterEach(() => { if (root) act(() => root.unmount()); container?.remove() })

describe('hevier: Statistics and Measures (M6)', () => {
  it('Statistics: the tiles two to a row, then the cards, then the links (D142)', () => {
    render(['/history-tab', '/stats'], { workouts: [workout(todayISO())] })
    expect(container.querySelector('.hv-day')).toBeNull()
    // No set times in the last 90 days: no Exercise time tile or card.
    expect(tiles()).toEqual(['sets', 'hours'])
    expect(cards()).toEqual(['sets', 'weekly'])
    expect(byText('[data-card="sets"] .hv-mset', 'Chest').querySelector('b').textContent).toBe('2')
    // Last week had none: no '+2', which would read as a gain (the critique, 2026-11-21).
    expect(byText('[data-card="sets"] .hv-mset', 'Chest').querySelector('.hv-mset-d').textContent).toBe('')
    expect(container.querySelector('[data-tile="sets"]').getAttribute('aria-label')).toBe('Sets per muscle, 2 sets this week')
    const hours = container.querySelector('[data-tile="hours"]')
    expect([hours.querySelector('.hv-stile-t').textContent, hours.querySelector('b').textContent]).toEqual(['Training time', '1 h'])
    expect(hours.getAttribute('aria-label')).toBe('Training time, 1 h in workouts this week')
    // Tile = now, card = more: the weekly chart does not repeat this week's time.
    // Its heading names what it plots (the ninth critique, 2026-11-22).
    expect(container.querySelector('.hv-chart-h h2').textContent).toBe('Weekly duration')
    // One heading style: the chart's title is headed as the cards' heads are.
    expect(container.querySelector('[data-card="weekly"] .hv-scard-h > h2').textContent).toBe('Weekly duration')
    // The page ends as Lifts does, with flat accent links, no icon cards and no filled button.
    expect(container.querySelector('.hv-linkrow')).toBeNull()
    expect(container.querySelector('.btn')).toBeNull()
    expect([...container.querySelectorAll('.hv-stat-ends .hv-chip')].map(b => [b.tagName, b.textContent]))
      .toEqual([['BUTTON', 'All statistics'], ['BUTTON', 'Structural balance'], ['BUTTON', 'Arrange']])
    act(() => byText('.hv-stat-ends .hv-chip', 'All statistics').click())
    expect(path).toBe('/stats/all')
    expect(container.querySelector('.hv-allstats .hv-pb-back').getAttribute('aria-label')).toBe('Statistics')
    expect(container.querySelector('.hv-allstats .hv-title').textContent).toBe('All statistics')
  })

  it('a kept-out entry\'s time does not go to the exercise after it (D57, D88)', () => {
    const SQUAT = EXDB.find(e => /^barbell full squat$/i.test(e.n)).id
    const t0 = Date.parse(todayISO() + 'T08:00:00'), at = min => t0 + min * 60000
    const tick = min => ({ w: 60, r: 8, done: true, at: at(min) })
    render(['/history-tab', '/stats'], { workouts: [{ id: 'wt', d: todayISO(), name: 'Push', start: t0, end: at(25), vol: 0,
      entries: [{ id: SQUAT, noProg: true, sets: [tick(5), tick(10), tick(15)] }, { id: BENCH, sets: [tick(18), tick(21)] }] }] })
    // Bench took 18 → 21 plus the 3 min before its first set; from the start it would read 21 min.
    expect(container.querySelector('[data-card="time"] .hv-scard-row b').textContent).toBe('6 min')
    expect(container.querySelector('[data-tile="time"] b').textContent).toBe('6 min')
  })

  it('a write to a field the page reads draws it again; another write does not (useSlicedS)', () => {
    render(['/stats'], { workouts: [workout(todayISO())], bodyweight: [{ d: daysAgo(1), w: 82.4 }] })
    const tile = () => container.querySelector('[data-tile="weight"]').getAttribute('aria-label')
    expect(tile()).toBe('Body weight, 82.4 kg')
    act(() => useStore.getState().update(s => { s.unit = 'lb' }))
    expect(tile()).toBe('Body weight, 82.4 lb')
    const n = shown.mock.calls.length
    act(() => useStore.getState().update(s => { s.restSec = 123 }))
    expect(shown.mock.calls.length).toBe(n)
  })

  it('a weigh-in brings the Body weight tile and card; the tile says its change and opens Measures', () => {
    const bw = [{ d: daysAgo(40), w: 83 }, { d: daysAgo(1), w: 82.4 }]
    render(['/stats'], { workouts: [workout(todayISO())], bodyweight: bw })
    expect(tiles()).toEqual(['weight', 'sets', 'hours'])
    expect(cards()).toEqual(['weight', 'sets', 'weekly'])
    const tile = container.querySelector('[data-tile="weight"]')
    expect(tile.getAttribute('aria-label')).toBe('Body weight, 82.4 kg, down 0.6 kg in 4 weeks')
    act(() => tile.click())
    expect(path).toBe('/measures')
    // Its ‹ says where it goes back to (the fresh audit, 2026-11-21).
    expect(container.querySelector('.hv-pb-back').getAttribute('aria-label')).toBe('Statistics')
  })

  it('… and not with the body module off', () => {
    render(['/stats'], { bodyweight: [{ d: daysAgo(1), w: 82.4 }], hvModuleParts: { 'body.weight': false } })
    expect(tiles()).not.toContain('weight')
    expect(cards()).not.toContain('weight')
  })

  it('draws the tiles and cards in the saved order, a hidden one not at all', () => {
    render(['/stats'], { workouts: [workout(todayISO())],
      hvStatsLayout: { tiles: { order: ['month', 'sets', 'hours'], hidden: ['hours'] }, cards: { order: ['weekly', 'sets'], hidden: ['sets'] } } })
    expect(tiles()).toEqual(['month', 'sets'])
    expect(cards()).toEqual(['weekly'])
    expect(container.querySelector('[data-tile="month"] b').textContent).toBe('1')
    // Its card switched off, the Sets tile opens nothing.
    expect(container.querySelector('[data-tile="sets"]').tagName).toBe('DIV')
  })

  it('/muscle-sets opens Statistics', () => {
    render(['/muscle-sets'])
    expect(path).toBe('/stats')
  })

  // D135 (2026-11-17): hevier.css hides upstream's week streak card on All statistics; happy-dom
  // applies no stylesheet, so the rule's selector is run here against the page as drawn.
  it('All statistics: hevier.css hides upstream’s week streak card', () => {
    render(['/stats/all'], { workouts: [workout(todayISO())] })
    const card = container.querySelector('[data-streak-card]')
    expect(card).toBeTruthy()
    const css = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../hevier.css'), 'utf8')
    const sel = css.match(/:root\[data-ui="hevier"\] (\.hv-allstats ~ [^{]*\[data-streak-card\])\{display:none\}/)?.[1]
    expect(sel).toBeTruthy()
    expect(container.querySelector(sel)).toBe(card)
  })

  it('the Sets per muscle card counts by week, month or year', () => {
    render(['/stats'], { workouts: [workout(todayISO())] })
    act(() => byText('.hv-chip', 'Year').click())
    expect(byText('.hv-chip', 'Year').getAttribute('aria-pressed')).toBe('true')
    expect(byText('.hv-mset', 'Chest')).toBeTruthy()
  })

  it('the Sets per muscle tile opens its card on Week, the tile’s period (the tenth critique, 2026-11-22)', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-11-22T12:00:00'))
    try {
      render(['/stats'], { workouts: [workout(daysAgo(40))] })
      const on = () => container.querySelector('[data-card="sets"] .hv-chip[aria-pressed="true"]').textContent
      // The card still opens on the shortest period with a set (D144).
      expect(on()).toBe('Year')
      const tile = container.querySelector('[data-tile="sets"]')
      expect(tile.tagName).toBe('BUTTON')
      act(() => tile.click())
      expect(on()).toBe('Week')
      act(() => byText('.hv-chip', 'Month').click())
      act(() => tile.click())
      expect(on()).toBe('Week')
    } finally { vi.useRealTimers() }
  })

  it('All statistics: the Muscles card keeps its bars without target ranges (D139)', () => {
    const was = hooks.statsOff
    hooks.statsOff = ['ranges']
    try {
      render(['/stats/all'], { muscleTargets: { chest: [2, 4] }, workouts: [workout(todayISO())] })
      const card = container.querySelector('[data-muscles]')
      expect(card.querySelector('.sbar-list .sbar-row')).toBeTruthy()
      expect(card.querySelector('.sbar-of')).toBeNull()
      expect([...card.querySelectorAll('button')].some(b => b.textContent === 'Ranges')).toBe(false)
      expect(card.textContent).not.toContain('Target range')
    } finally { hooks.statsOff = was }
  })

  it('an empty history says so on the sets card, and links no Structural balance', () => {
    render(['/stats'])
    expect(container.textContent).toContain('No sets in this period yet.')
    expect([...container.querySelectorAll('.hv-stat-ends .hv-chip')].map(b => b.textContent)).toEqual(['All statistics', 'Arrange'])
  })

  // The owner's choice after the third critique: an odd last tile keeps its half, not a mostly empty full row.
  it('no tile spans both columns, an odd last one included', () => {
    const css = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../hevier.css'), 'utf8')
    expect(css).not.toMatch(/\.hv-stile[^{]*\{[^}]*grid-column: *1 *\/ *-1/)
  })

  it('upstream’s ?focus= links land on upstream’s statistics', () => {
    render(['/stats?focus=weekly-volume'])
    expect(path).toBe('/stats/all')
    expect(search).toBe('?focus=weekly-volume')
  })

  it('Measures: body weight with upstream’s log, then measurements and photos', () => {
    render(['/history-tab', '/measures'], { bodyweight: [{ d: todayISO(), t: Date.now(), w: 80 }] })
    expect(container.querySelector('.big').textContent).toContain('80')
    expect(container.querySelector('[aria-current="page"], .on, .active')?.textContent).toContain('History')
    expect(container.querySelector('.hv-pb-back').getAttribute('aria-label')).toBe('History')
    act(() => byText('button', 'Log').click())
    expect(useUI.getState().sheets).toHaveLength(1)
    // The recent weigh-ins are one button to the whole log (the fresh audit, 2026-11-21).
    const list = container.querySelector('.hv-ms-list')
    expect(list.tagName).toBe('BUTTON')
    expect(list.querySelectorAll('button')).toHaveLength(0)
    act(() => list.click())
    expect(useUI.getState().sheets).toHaveLength(2)
    // Each row says what is there, with its day (the critique, 2026-11-21).
    // Empty, each row says so (the seventh critique, 2026-11-22).
    expect(byText('.hv-linkrow', 'Body measurements').querySelector('.hv-sub').textContent).toBe('None yet')
    expect(byText('.hv-linkrow', 'Progress photos').querySelector('.hv-sub').textContent).toBe('None yet')
    act(() => byText('.hv-linkrow', 'Body measurements').click())
    expect(path).toBe('/measurements')
  })

  it('Measures: headings name each part; the chart says its last weight and change; the empty well logs one (the eighth round, 2026-11-22)', () => {
    // Calendar days, not 24-hour steps: across a clock change those land on the wrong date late in the evening.
    const ago = days => { const d = new Date(); d.setDate(d.getDate() - days); return isoOf(d) }
    render(['/measures'], { bodyweight: [{ d: ago(30), w: 82 }, { d: todayISO(), w: 80.5 }] })
    expect([...container.querySelectorAll('h2')].map(h => h.textContent)).toEqual(['Body weight', 'Recent weigh-ins', 'Measurements and photos'])
    expect(container.querySelector('.chart').getAttribute('aria-label')).toBe('Body weight chart, 80.5 kg, down 1.5 kg in 30 days')
    act(() => root.unmount()); container.remove()
    render(['/measures'])
    const well = container.querySelector('.hv-ms-empty')
    expect(well.tagName).toBe('BUTTON')
    act(() => well.click())
    expect(useUI.getState().sheets).toHaveLength(1)
  })

  it('Measures: with weigh-ins from Health Connect the empty well names it, with no Log', async () => {
    await initWeighInSource(() => ({ readWeight: true }), () => {})
    try {
      render(['/measures'])
      expect(byText('button', 'Log')).toBeUndefined()
      expect(container.textContent).toContain('From Health Connect')
      expect(container.querySelector('.hv-ms-empty').tagName).toBe('DIV')
      expect(container.querySelector('.hv-ms-empty').textContent).toBe('No weigh-ins yet from Health Connect. Check its weight permission.')
    } finally { await initWeighInSource(() => ({ readWeight: false }), () => {}) }
  })

  // The audit, 2026-11-21: with a goal set the button shows the number and says what it is.
  it('Measures: the Goal button says Goal with its number and unit, the distance under the weight', () => {
    render(['/measures'], { bodyweight: [{ d: todayISO(), t: Date.now(), w: 80 }], targetW: 75 })
    const goal = [...container.querySelectorAll('button')].find(b => b.textContent === '75 kg')
    expect(goal.getAttribute('aria-label')).toBe('Goal 75 kg')
    expect(container.querySelector('.hv-ms-gap').textContent).toBe('5 kg to lose')
    act(() => root.unmount()); container.remove()
    render(['/measures'], { bodyweight: [{ d: todayISO(), t: Date.now(), w: 80 }] })
    expect(byText('button', 'Set goal')).toBeTruthy()
    expect(container.querySelector('.hv-ms-gap')).toBeNull()
  })

  const H = 'a'.repeat(64)
  it('Measures: the measurements row gives the last value, the photos row the count', () => {
    render(['/measures'], { measurements: [{ d: '2026-11-03', waist: 82 }],
      dayPhotos: { [H]: { d: '2026-11-01', m: { hash: H, kind: 'image', mime: 'image/jpeg', size: 1000, width: 600, height: 800 } } } })
    expect(byText('.hv-linkrow', 'Body measurements').querySelector('.hv-sub').textContent).toMatch(/^Waist 82 cm · 3 Nov/)
    expect(byText('.hv-linkrow', 'Progress photos').querySelector('.hv-sub').textContent).toMatch(/^1 photo · 1 Nov/)
  })

  it('upstream’s own ‹ on a page under Measures goes back there, not to Home', () => {
    render(['/history-tab', '/measures', '/measurements'])
    act(() => container.querySelector('.hdr > .iconbtn').click())
    expect(path).toBe('/measures')
  })

  it('… and opened directly, falls back to the fork page above it', () => {
    render(['/progress-photos'])
    act(() => container.querySelector('.hdr > .iconbtn').click())
    expect(path).toBe('/measures')
  })

  it('… and Muscle balance goes back to Statistics (review S3: these fail if upstream’s header changes)', () => {
    render(['/structural-balance'])
    act(() => container.querySelector('.hdr > .iconbtn').click())
    expect(path).toBe('/stats')
  })
})
