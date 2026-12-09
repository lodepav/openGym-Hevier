// Hevy's Profile chart (reference/SCREENS.md §5): the last 12 weeks as bars, switched between
// Duration · Volume · Reps. In sets mode (hevier/DECISIONS.md D18) Volume is Sets, and a tap on a
// week lists its sets per muscle. A tap on any week puts its value in the headline (2026-10-25). Values come from hevier/lib/weekly-series.js.
// On Statistics it follows the page's phase filter (D142); untapped its headline is a plain title, as
// this week's figure is the Training time tile's, headed as the page's cards are (hv-scard-h).
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSlicedS } from '../lib/sliced-s-run.js'
import { useUI } from '../../store/useUI.js'
import { t, tn } from '../../lib/i18n.js'
import { fmtNum, todayISO, weekStartOf } from '../../lib/format.js'
import { fmtDate } from '../lib/dates.js'
import { durationWords } from '../lib/elapsed.js'
import { muscleText } from '../lib/main-muscle.js'
import { weeklySeries, SERIES, inWeek, niceMax, labelledWeeks, fittedWeeks } from '../lib/weekly-series.js'
import { nearestIndex } from '../lib/nearest-bar.js'
import { menuSheet } from '../../sheets.jsx'
import Icon from '../../components/Icon.jsx'
import { volumeMode, muscleMode, muscleSets } from '../lib/volume.js'
import { countedWorkouts } from '../../lib/counted-log.js'
import { sessionVolume } from '../../lib/history.js'
import { usePhasedS, useStatsPhase } from '../lib/shared-phase-run.js'
import { useNamesAbove } from './MuscleSetsCard.jsx'

const LABEL = { duration: 'Duration', volume: 'Volume', sets: 'Sets', reps: 'Reps' }
// The heading names what the bars plot, following the chip (the ninth critique, 2026-11-22).
const HEAD = { duration: 'Weekly duration', volume: 'Weekly volume', sets: 'Weekly sets', reps: 'Weekly reps' }
// Hevy's range picker over the chart, a view choice that is not kept.
const RANGES = [{ weeks: 12, label: 'Last 12 weeks' }, { weeks: 26, label: 'Last 6 months' }, { weeks: 52, label: 'Last year' }]

// The list as its own component, so it can measure whether the names go above the bars (the fifth audit, 2026-11-21).
function WeekSplit({ list }) {
  const [ref, above] = useNamesAbove()
  return <div className={'hv-msets' + (above ? ' hv-msets-above' : '')} ref={ref}>{list.map(m => <div key={m.muscle} className="hv-wd-split">
    <span>{muscleText(m.muscle)}</span>
    <span className="hv-mset-bar"><i style={{ width: (m.sets / list[0].sets) * 100 + '%' }} /></span>
    <b>{tn('{0} set', '{0} sets', m.sets)}</b>
  </div>)}</div>
}

/** A week's sets per muscle, from a tap on its bar. */
function weekSheet(S, week) {
  const ws = countedWorkouts(S.workouts, S.routines).filter(w => inWeek(w, week, weekStartOf(S)))
  const list = muscleSets(ws.flatMap(w => w.entries || []), muscleMode(S))
  useUI.getState().openSheet(() => <>
    <h3>{t('Week of {0}', fmtDate(week, true))}</h3>
    {list.length ? <WeekSplit list={list} /> : <div className="muted small">{t('No sets in this period yet.')}</div>}
  </>)
}

// Drawn again only when one of these changes, not on every store write.
const READS = ['workouts', 'routines', 'bodyweight', 'volumeBodyweight', 'volumeWarmups', 'modules', 'hvModuleParts', 'unit',
  'weekStart', 'hvVolume', 'hvMuscleSets', 'hvMainMuscle', 'customEx']

export default function WeeklyChart() {
  const raw = useSlicedS(READS)
  const S = usePhasedS(raw)
  const phase = useStatsPhase(s => s.phase)
  const [pick, setKind] = useState('duration')
  const [weeks, setWeeks] = useState(12)
  const [sel, setSel] = useState(null)
  const sets = volumeMode(S) === 'sets'
  // The Volume chip is Sets in sets mode; the choice follows a switch made in Settings.
  const kinds = SERIES.map(k => (k === 'volume' && sets ? 'sets' : k))
  const kind = pick === 'volume' || pick === 'sets' ? (sets ? 'sets' : 'volume') : pick
  // Exercises kept out of progression are kept out of the chart (D57).
  // Once per change of what the series reads, not per store write (the fresh audit, 2026-11-21).
  const today = todayISO(), weekStart = weekStartOf(S)
  const pts = useMemo(() => weeklySeries(countedWorkouts(S.workouts, S.routines), kind, { today, weeks, weekStart, vol: w => sessionVolume(w, S) }),
    [raw.workouts, raw.routines, raw.bodyweight, raw.volumeBodyweight, raw.volumeWarmups, raw.modules, raw.hvModuleParts, phase, kind, weeks, today, weekStart]) // eslint-disable-line react-hooks/exhaustive-deps
  const max = niceMax(Math.max(...pts.map(p => p.value)), kind)
  const fmt = v => (kind === 'duration' ? (v ? durationWords(v) : t('{0} min', 0)) : kind === 'volume' ? fmtNum(Math.round(v)) + ' ' + S.unit
    : kind === 'sets' ? tn('{0} set', '{0} sets', v) : fmtNum(v) + ' ' + (v === 1 ? t('rep') : t('reps')))
  const axis = v => (kind === 'duration' ? Math.round(v / 3600000 * 10) / 10 + ' h' : fmtNum(Math.round(v)))
  const day = iso => fmtDate(iso)
  const picked = pts.find(p => p.week === sel)
  const weekText = p => t('Week of {0}', fmtDate(p.week, true)) + ': ' + fmt(p.value)
  const tap = p => { const on = p.week === sel; setSel(on ? null : p.week); if (kind === 'sets' && !on) weekSheet(S, p.week) }
  const head = picked ? weekText(picked) : t(HEAD[kind])
  // Large system text widens the dates: measure the widest one and keep only the dates that fit.
  const axisRef = useRef(null), probeRef = useRef(null)
  const [fit, setFit] = useState(null)
  const widest = pts.map(p => day(p.week)).reduce((a, b) => (b.length > a.length ? b : a), '')
  useLayoutEffect(() => {
    const ax = axisRef.current, pr = probeRef.current
    if (ax && pr) setFit(fittedWeeks(pts.length, ax.clientWidth, pr.offsetWidth))
  }, [pts.length, widest])
  const dated = fit && fit.every(i => i < pts.length) ? fit : labelledWeeks(pts.length)
  return <div className="hv-chart">
    <div className="hv-chart-h hv-scard-h"><h2>{head}</h2>
      <button type="button" className="hv-link hv-range" onClick={() => menuSheet({
        title: t('Period'), items: RANGES.map(o => ({ label: t(o.label), on: o.weeks === weeks, onClick: () => setWeeks(o.weeks) })) })}>
        {t(RANGES.find(o => o.weeks === weeks).label)}<Icon name="chevronDown" /></button></div>
    <div className="hv-plot">
    {/* one handler for the bars: a bar's own click (also TalkBack's and a key's) picks it, a tap between bars the nearest */}
    <div className="hv-bars" role="group" aria-label={t(LABEL[kind])} onClick={e => {
      const cols = [...e.currentTarget.children]
      const hit = e.target.closest('.hv-barcol')
      const i = hit ? cols.indexOf(hit) : nearestIndex(e.clientX, cols.map(c => { const r = c.getBoundingClientRect(); return r.left + r.width / 2 }))
      if (pts[i]) tap(pts[i])
    }}>
      {pts.map(p => {
        const bar = <i style={{ height: Math.round((p.value / max) * 100) + '%' }} className={p.value ? '' : 'zero'} />
        const on = p.week === sel
        return <button key={p.week} type="button" className={'hv-barcol' + (on ? ' on' : '')} title={weekText(p)} aria-label={weekText(p)} aria-pressed={on}>{bar}</button>
      })}
    </div>
    {/* the axis on the right, Hevy's: the top line and its half */}
    <div className="hv-yaxis" aria-hidden="true"><span>{axis(max)}</span><span>{axis(max / 2)}</span><span>0</span></div>
    <div className="hv-xaxis" aria-hidden="true" style={{ '--n': pts.length }} ref={axisRef}>
      {dated.map(i => <span key={i} style={{ '--i': i }}>{day(pts[i].week)}</span>)}
      <b className="hv-xprobe" ref={probeRef}>{widest}</b>
    </div>
    </div>
    <div className="hv-chips">{kinds.map(k => <button key={k} type="button" className={'hv-chip' + (k === kind ? ' on' : '')}
      aria-pressed={k === kind} onClick={() => setKind(k)}>{t(LABEL[k])}</button>)}</div>
  </div>
}
