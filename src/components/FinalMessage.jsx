import { useEffect, useState } from 'react'
import Reveal from './Reveal'
import Critter from './Critter'
import { FINAL_MESSAGE, SIGNATURE } from '../content'
export default function FinalMessage() {
  const [hearts, setHearts] = useState([])
  useEffect(() => {
    let id = 0
    const t = setInterval(() => {
      id++
      setHearts(h => [...h.slice(-14), { id, left: Math.random() * 100, size: 12 + Math.random() * 26, dur: 6 + Math.random() * 6 }])
    }, 900)
    return () => clearInterval(t)
  }, [])
  return (
    <section id="final">
      {hearts.map(h => <span key={h.id} className="fh" style={{ left: `${h.left}%`, fontSize: h.size, animationDuration: `${h.dur}s` }} aria-hidden="true">♥</span>)}
      <Reveal as="h2">I’m so glad <em>it’s you.</em></Reveal>
      <Reveal as="p" className="m">{FINAL_MESSAGE}</Reveal>
      <Reveal className="sig">{SIGNATURE}</Reveal>
      <Reveal className="pals">
        <Critter kind="bunny" size={84} delay={0} />
        <Critter kind="bear" size={84} delay={0.6} />
        <Critter kind="cat" size={84} delay={1.2} />
      </Reveal>
    </section>
  )
}
