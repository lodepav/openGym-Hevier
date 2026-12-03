// @vitest-environment happy-dom
// The strap's heart rate page (D80): a running set's time on top, counting the way its row does:
// up for cardio (D53), down for a hold on the big clock (D89), so the two never disagree.
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../lib/hr-strap-run.js', () => ({
  liveStrap: () => ({ state: 'connected', last: null }), onLive: () => () => {}, workoutSamples: async () => [],
}))
const { strapScreen } = await import('./StrapScreen.jsx')
const { useUI } = await import('../../store/useUI.js')
const { useStore } = await import('../../store/useStore.js')
const { EXDB } = await import('../../lib/exercises.js')

globalThis.IS_REACT_ACT_ENVIRONMENT = true
let root, host
const NOW = Date.parse('2026-12-03T10:00:00')
function open(set) {
  useStore.setState(st => ({ S: { ...st.S, active: { id: 'w1', start: NOW - 600_000, entries: [{ id: EXDB[0].id, sets: [set] }] } } }))
  strapScreen()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  act(() => root.render(useUI.getState().sheets.at(-1).render(() => {})))
  return host.querySelector('.hv-hrscreen-time')
}

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(NOW); useUI.setState({ sheets: [] }) })
afterEach(() => { if (root) act(() => root.unmount()); host?.remove(); root = host = null; vi.useRealTimers() })

describe('hevier heart rate page, a running set', () => {
  it('counts a cardio set up', () => {
    const time = open({ min: 20, hvRun: NOW - 90_000 })
    expect(time.textContent).toBe('1:30Time')
  })

  it('counts a hold down, as its ring does', () => {
    const time = open({ sec: 60, hvRun: NOW - 20_000, hvGoal: 60 })
    expect(time.textContent).toBe('0:40Time left')
  })
})
