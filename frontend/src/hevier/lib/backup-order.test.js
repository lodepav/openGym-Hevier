// @vitest-environment happy-dom
// Seam S77: back-to-back writeAutoBackup calls (FinishSheet writes right after doFinishWorkout)
// run in call order so the older snapshot can never finish last and overwrite the newer one.
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { todayISO } from '../../lib/format.js'

const h = vi.hoisted(() => ({
  files: new Map(),
  written: [],
  checkDelay: [],
  writeDelay: [],
}))

const wait = ms => new Promise(r => setTimeout(r, ms))

vi.mock('@capacitor/filesystem', () => ({
  Directory: { Data: 'DATA', Documents: 'DOCUMENTS', Cache: 'CACHE' },
  Encoding: { UTF8: 'utf8' },
  Filesystem: {
    readFile: async ({ path, directory }) => {
      const k = directory + '/' + path
      if (!h.files.has(k)) throw new Error('File does not exist')
      return { data: h.files.get(k) }
    },
    writeFile: async ({ path, directory, data }) => {
      const d = directory === 'DOCUMENTS' ? h.writeDelay.shift() : 0
      if (d) await wait(d)
      h.files.set(directory + '/' + path, data)
      if (directory === 'DOCUMENTS') h.written.push(JSON.parse(data))
      return { uri: 'file://' + path }
    },
    readdir: async () => ({ files: [] }),
    deleteFile: async () => {},
  },
}))

vi.mock('@capacitor/core', () => ({
  registerPlugin: () => ({
    check: async () => {
      const d = h.checkDelay.shift()
      if (d) await wait(d)
      return { ok: true }
    },
    write: async ({ data }) => {
      h.written.push(JSON.parse(data))
      return { ok: true }
    },
    prune: async () => ({ deleted: 0 }),
    release: async () => undefined,
  }),
}))

const { writeAutoBackup, BACKUP_FOLDER_FILE, _resetBackupFolder } = await import('../../lib/mobile.js')
const SYNC = 'content://com.android.externalstorage.documents/tree/primary%3ASync'
const today = 'DOCUMENTS/openGym/opengym-backup-' + todayISO() + '.json'

beforeEach(() => {
  h.files.clear()
  h.written.length = 0
  h.checkDelay.length = 0
  h.writeDelay.length = 0
  _resetBackupFolder()
})

describe('hevier: writeAutoBackup keeps call order (S77)', () => {
  it('in a chosen folder, the second snapshot lands last even when the first is slower', async () => {
    h.files.set('DATA/' + BACKUP_FOLDER_FILE, JSON.stringify({ uri: SYNC, label: 'Sync' }))
    h.checkDelay.push(40, 0)
    const first = writeAutoBackup({ step: 1, hvPhase: null })
    const second = writeAutoBackup({ step: 2, hvPhase: { p: 'maintaining' } })
    await Promise.all([first, second])
    expect(h.written.map(x => x.step)).toEqual([1, 2])
    expect(h.written.at(-1).hvPhase).toEqual({ p: 'maintaining' })
  })

  it('in Documents/openGym, the second snapshot lands last even when the first write is slower', async () => {
    h.writeDelay.push(40, 0)
    const first = writeAutoBackup({ step: 1 })
    const second = writeAutoBackup({ step: 2 })
    await Promise.all([first, second])
    expect(h.written.map(x => x.step)).toEqual([1, 2])
    expect(JSON.parse(h.files.get(today))).toEqual({ step: 2 })
  })
})
