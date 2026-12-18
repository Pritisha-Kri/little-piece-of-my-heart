import Reveal from './Reveal'
import usePlayer from '../hooks/usePlayer'
import { VOICE_SRC } from '../content'
import { fmt } from '../utils'
const BARS = Array.from({ length: 54 }, (_, i) => 18 + Math.abs(Math.sin(i * 0.55) * 60 + Math.sin(i * 1.7) * 20))
export default function VoiceMessage() {
  const p = usePlayer(VOICE_SRC, 72)
  const f = p.time / p.total
  const seek = e => { const r = e.currentTarget.getBoundingClientRect(); p.seek((e.clientX - r.left) / r.width) }
  const key = e => { if (e.key === 'ArrowRight') p.seek(Math.min(1, f + 0.05)); if (e.key === 'ArrowLeft') p.seek(Math.max(0, f - 0.05)) }
  return (
    <section id="voice">
      <Reveal as="h2">If you ever miss <em>my voice...</em></Reveal>
      <Reveal as="p" className="sub">Press play. I’m right here.</Reveal>
      <Reveal className="vp">
        <button className="pb" onClick={p.toggle} aria-label={p.playing ? 'Pause voice message' : 'Play voice message'}>{p.playing ? '❚❚' : '▶'}</button>
        <div className="vm">
          <div className="wf" onClick={seek} onKeyDown={key} role="slider" tabIndex={0} aria-label="Seek" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(f * 100)}>
            {BARS.map((h, i) => <b key={i} className={i / BARS.length < f ? 'f' : ''} style={{ height: `${h}%` }} />)}
          </div>
          <div className="bar"><i style={{ width: `${f * 100}%` }} /></div>
          <div className="tm"><span>{fmt(p.time)}</span><span>{fmt(p.total)}</span></div>
        </div>
      </Reveal>
    </section>
  )
}
