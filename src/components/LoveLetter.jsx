import { Fragment, useState } from 'react'
import Reveal from './Reveal'
import Critter from './Critter'
import { LETTER, LETTER_TITLE } from '../content'
export default function LoveLetter() {
  const [open, setOpen] = useState(false)
  return (
    <section id="letter">
      <Reveal as="h2">A letter, just <em>for you</em></Reveal>
      <Reveal as="p" className="sub">Sealed with all my love</Reveal>
      <div className={`env ${open ? 'open' : ''}`} onClick={() => !open && setOpen(true)}>
        <Critter kind="cat" size={76} delay={0.4} className="cat-top" />
        <div className="back" />
        <div className="paper">
          {LETTER_TITLE && <h3>{LETTER_TITLE}</h3>}
          {LETTER.map((item, i) => {
            const isObj = typeof item === 'object' && item !== null
            const text = isObj ? item.text : item
            const lines = text.split('\n')
            const content = lines.map((line, j) => (
              <Fragment key={j}>{line}{j < lines.length - 1 && <br />}</Fragment>
            ))
            return <p key={i}>{isObj && item.bold ? <strong>{content}</strong> : content}</p>
          })}
        </div>
        <div className="front" />
        <div className="flap" />
        <div className="seal">♥</div>
      </div>
      <button className="btn" onClick={() => setOpen(o => !o)}>{open ? 'Close the letter ♡' : 'Open my letter ♡'}</button>
    </section>
  )
}
