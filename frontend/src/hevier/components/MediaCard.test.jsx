// @vitest-environment happy-dom
// The music card on the heart rate page (D152): shown only when switched on, with access and
// something playing; its buttons are named and send the plugin's controls.
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const h = vi.hoisted(() => ({ on: true, cb: null, sent: [], stopped: 0 }))
vi.mock('../lib/media-session-run.js', () => ({
  musicOn: () => h.on,
  listen: cb => { h.cb = cb; return () => { h.stopped++ } },
  control: what => { h.sent.push(what) },
}))
const { default: MediaCard } = await import('./MediaCard.jsx')

globalThis.IS_REACT_ACT_ENVIRONMENT = true
let root, host
const song = { pkg: 'p', app: 'Player', title: 'Song', artist: 'Band', artKey: '', art: null, icon: null,
  playing: true, position: 60000, duration: 120000, speed: 1, at: 1000, canPrev: false, canNext: true }
function render() {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  act(() => root.render(<MediaCard now={1000} />))
}

beforeEach(() => { h.on = true; h.cb = null; h.sent = []; h.stopped = 0 })
afterEach(() => { if (root) act(() => root.unmount()); host?.remove(); root = host = null })

describe('hevier music card', () => {
  it('draws nothing and listens to nothing while switched off', () => {
    h.on = false
    render()
    expect(h.cb).toBe(null)
    expect(host.innerHTML).toBe('')
  })

  it('draws nothing without access or without a session', () => {
    render()
    act(() => h.cb({ granted: false, media: null }))
    expect(host.innerHTML).toBe('')
    act(() => h.cb({ granted: true, media: null }))
    expect(host.innerHTML).toBe('')
  })

  it('shows what plays with named controls, and stops listening when closed', () => {
    render()
    act(() => h.cb({ granted: true, media: song }))
    expect(host.querySelector('.hv-media-text').textContent).toBe('SongBand · Player')
    expect(host.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')).toBe('50')
    const btn = name => host.querySelector(`button[aria-label="${name}"]`)
    expect(btn('Previous track').disabled).toBe(true)
    act(() => btn('Pause').click())
    act(() => btn('Next track').click())
    expect(h.sent).toEqual(['playPause', 'next'])
    act(() => root.unmount())
    root = null
    expect(h.stopped).toBe(1)
  })
})
