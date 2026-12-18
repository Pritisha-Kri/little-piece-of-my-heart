import { useEffect, useRef, useState } from 'react'
// Real <audio> when src is set; simulated playback when it is empty.
export default function usePlayer(src, fallbackDuration = 72, loop = false) {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [total, setTotal] = useState(fallbackDuration)
  const audio = useRef(null)

  useEffect(() => {
    if (!src) { audio.current = null; return }
    const a = new Audio(src)
    a.loop = loop
    a.onloadedmetadata = () => setTotal(a.duration)
    a.ontimeupdate = () => setTime(a.currentTime)
    a.onended = () => setPlaying(false)
    audio.current = a
    return () => { a.pause(); audio.current = null }
  }, [src, loop])

  useEffect(() => {
    const a = audio.current
    if (a) {
      if (playing) a.play().catch(() => setPlaying(false)); else a.pause()
      return
    }
    if (!playing) return
    const id = setInterval(() => setTime(t => (t + 0.25) % total), 250)
    return () => clearInterval(id)
  }, [playing, total, src])

  return {
    playing, time, total,
    toggle: () => setPlaying(p => !p),
    play: () => setPlaying(true),
    seek: f => { setTime(f * total); if (audio.current) audio.current.currentTime = f * total },
    setMuted: m => { if (audio.current) audio.current.muted = m },
  }
}
