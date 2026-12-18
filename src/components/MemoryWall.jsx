import { useEffect, useState } from 'react'
import Reveal from './Reveal'
import { PHOTOS } from '../content'
import { photoStyle } from '../utils'
const ROT = [-5, 3, -2, 6, -4, 2, -6, 4, -3, 5, -1, 3]
export default function MemoryWall() {
  const [open, setOpen] = useState(null) // index or null
  const go = d => setOpen(i => (i + d + PHOTOS.length) % PHOTOS.length)

  useEffect(() => {
    if (open === null) return
    const onKey = e => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section id="wall">
      <Reveal as="h2">Our little <em>memory wall</em></Reveal>
      <Reveal as="p" className="sub">Tap a photo to look closer</Reveal>
      <div className="wall">
        {PHOTOS.map((p, i) => (
          <button key={i} className="pol" style={{ '--r': `${ROT[i % 12]}deg`, '--t': `${ROT[(i + 3) % 12] * 1.5}deg` }}
            onClick={() => setOpen(i)} aria-label={`Open photo: ${p.caption}`}>
            <i />
            <div className={`ph${p.src ? ' has-img' : ''}`} style={p.src ? { aspectRatio: p.ratio || '3 / 4' } : { ...photoStyle(i, p.src), aspectRatio: p.ratio || '3 / 4' }}>
              {p.src && <img src={encodeURI(p.src)} alt={p.caption} loading="lazy" style={{ objectPosition: p.pos || 'center 25%' }} />}
            </div>
            <span>{p.caption}</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div id="lb" className="on" role="dialog" aria-modal="true" aria-label="Photo preview" onClick={e => e.target === e.currentTarget && setOpen(null)}>
          <button className="lbx" onClick={() => setOpen(null)} aria-label="Close" autoFocus>✕</button>
          <button className="lbn p" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <div className="lbc">
            <div className={`ph${PHOTOS[open].src ? ' has-img' : ''}`} style={PHOTOS[open].src ? undefined : photoStyle(open, PHOTOS[open].src)}>
              {PHOTOS[open].src && <img src={encodeURI(PHOTOS[open].src)} alt={PHOTOS[open].caption} />}
            </div>
            <span>{PHOTOS[open].caption}</span>
          </div>
          <button className="lbn n" onClick={() => go(1)} aria-label="Next">›</button>
        </div>
      )}
    </section>
  )
}
