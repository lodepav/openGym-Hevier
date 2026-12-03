import { describe, it, expect } from 'vitest'
import { mergeMedia, positionAt, progressAt, byLine, cardShown } from './media-session.js'

const song = { pkg: 'com.spotify', app: 'Spotify', title: 'Song', artist: 'Band', artKey: 'k1',
  playing: true, position: 30000, duration: 180000, speed: 1, at: 1000 }

describe('mergeMedia', () => {
  it('keeps the icon and art the plugin did not send again', () => {
    const first = mergeMedia(null, { ...song, icon: 'data:i', art: 'data:a' })
    const next = mergeMedia(first, { ...song, playing: false })
    expect(next.icon).toBe('data:i')
    expect(next.art).toBe('data:a')
  })
  it('drops them for another app or another cover', () => {
    const first = mergeMedia(null, { ...song, icon: 'data:i', art: 'data:a' })
    expect(mergeMedia(first, { ...song, pkg: 'other', artKey: 'k2' })).toMatchObject({ icon: null, art: null })
  })
  it('takes no art when the session has none', () => {
    const first = mergeMedia(null, { ...song, icon: 'data:i', art: 'data:a' })
    expect(mergeMedia(first, { ...song, artKey: '' }).art).toBe(null)
  })
  it('is null when nothing plays', () => {
    expect(mergeMedia({ ...song }, null)).toBe(null)
  })
})

describe('positionAt and progressAt', () => {
  it('moves on by the time since while playing, at its speed', () => {
    expect(positionAt(song, 11000)).toBe(40000)
    expect(positionAt({ ...song, speed: 1.5 }, 11000)).toBe(45000)
  })
  it('stays put while paused', () => {
    expect(positionAt({ ...song, playing: false }, 99000)).toBe(30000)
  })
  it('stops at the end', () => {
    expect(positionAt(song, 10_000_000)).toBe(180000)
    expect(progressAt(song, 10_000_000)).toBe(1)
  })
  it('has no progress without a length', () => {
    expect(progressAt({ ...song, duration: 0 }, 11000)).toBe(null)
    expect(progressAt(song, 1000)).toBeCloseTo(1 / 6)
  })
})

describe('byLine and cardShown', () => {
  it('joins artist and app, either alone', () => {
    expect(byLine(song)).toBe('Band · Spotify')
    expect(byLine({ ...song, artist: '' })).toBe('Spotify')
    expect(byLine({ ...song, app: '' })).toBe('Band')
  })
  it('shows only when on, granted and something plays', () => {
    expect(cardShown({ on: true, granted: true, media: song })).toBe(true)
    expect(cardShown({ on: false, granted: true, media: song })).toBe(false)
    expect(cardShown({ on: true, granted: false, media: song })).toBe(false)
    expect(cardShown({ on: true, granted: true, media: null })).toBe(false)
  })
})
