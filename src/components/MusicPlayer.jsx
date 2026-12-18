import { useEffect, useState } from 'react'
import usePlayer from '../hooks/usePlayer'
import { MUSIC_SRC, MUSIC_TITLE, MUSIC_ARTIST } from '../content'
export default function MusicPlayer({ unlocked }) {
  const p = usePlayer(MUSIC_SRC, 200, true)
  const [muted, setMuted] = useState(false)
  // Unlocking is a user gesture, so music can start right away if a track is set.
  useEffect(() => { if (unlocked && MUSIC_SRC) p.play() }, [unlocked])
  const mute = () => { const m = !muted; setMuted(m); p.setMuted(m) }
  return (
    <div id="mp" className={p.playing ? 'on' : ''} role="region" aria-label="Background music">
      <div className="eq"><i /><i /><i /></div>
      <div className="t">{MUSIC_TITLE}<small>{MUSIC_ARTIST}</small></div>
      <button className="pl" onClick={p.toggle} aria-label={p.playing ? 'Pause music' : 'Play music'}>{p.playing ? '❚❚' : '▶'}</button>
      <button onClick={mute} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? '✕' : '♪'}</button>
    </div>
  )
}
