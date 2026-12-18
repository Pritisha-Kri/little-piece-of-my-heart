import Reveal from './Reveal'
import { MARQUEE_MEDIA } from '../content'
export default function Welcome() {
  return (
    <section id="welcome">
      <Reveal as="h2">Welcome to my<br /><em>little world</em></Reveal>
      <Reveal as="p" className="sub">Everything in here is yours.</Reveal>
      <Reveal className="collage">
        <div className="collage-track">
          {MARQUEE_MEDIA.map((m, i) => (
            <div key={m.src} className="ph has-img" style={{ aspectRatio: m.ratio }}>
              {m.type === 'video' ? (
                <video
                  src={encodeURI(m.src)}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={e => {
                    const v = e.currentTarget
                    if (v.videoWidth && v.videoHeight) {
                      v.parentElement.style.aspectRatio = `${v.videoWidth} / ${v.videoHeight}`
                    }
                  }}
                />
              ) : (
                <img
                  src={encodeURI(m.src)}
                  alt={`Memory ${i + 1}`}
                  decoding="async"
                  style={{ objectPosition: 'center 25%' }}
                />
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
