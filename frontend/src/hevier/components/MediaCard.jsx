// [hevier] The music card on the heart rate page (hevier/DECISIONS.md D152): what plays on the
// phone, with play, pause and skip. Android only, when switched on in the strap's settings and
// notification access is given; otherwise it draws nothing. It listens only while it is shown.
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n.js'
import Icon from '../../components/Icon.jsx'
import { musicOn, listen, control } from '../lib/media-session-run.js'
import { progressAt, positionAt, byLine, cardShown } from '../lib/media-session.js'
import { elapsedClock } from '../lib/elapsed.js'

/** `now`: the page's clock, which ticks each second, for the progress bar. */
export default function MediaCard({ now }) {
  const [on] = useState(musicOn)
  const [st, setSt] = useState({ granted: false, media: null })
  useEffect(() => (on ? listen(setSt) : undefined), [on])
  const m = st.media
  if (!cardShown({ on, granted: st.granted, media: m })) return null
  const p = progressAt(m, now)
  const pic = m.art || m.icon
  return <div className="hv-media" role="group" aria-label={t('Music')}>
    {pic ? <img className={'hv-media-art' + (m.art ? '' : ' icon')} src={pic} alt="" /> : <span className="hv-media-art"><Icon name="speaker" /></span>}
    <div className="hv-media-text">
      <b>{m.title}</b>
      {byLine(m) && <span>{byLine(m)}</span>}
    </div>
    <div className="hv-media-btns">
      <button type="button" className="hv-media-prev" aria-label={t('Previous track')} disabled={!m.canPrev} onClick={() => control('previous')}><Icon name="skipForward" /></button>
      <button type="button" aria-label={m.playing ? t('Pause') : t('Play')} onClick={() => control('playPause')}><Icon name={m.playing ? 'pause' : 'play'} /></button>
      <button type="button" aria-label={t('Next track')} disabled={!m.canNext} onClick={() => control('next')}><Icon name="skipForward" /></button>
    </div>
    {p != null && <div className="hv-media-bar" role="progressbar" aria-label={t('Playback position')}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}
      aria-valuetext={elapsedClock(positionAt(m, now) / 1000) + ' / ' + elapsedClock(m.duration / 1000)}>
      <i style={{ width: (p * 100) + '%' }} />
    </div>}
  </div>
}
