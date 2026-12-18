import Reveal from './Reveal'
import { POEM } from '../content'
export default function Poem() {
  return (
    <section id="poem">
      <div className="orn">✦ ✧ ✦</div>
      <Reveal as="h2">10 Things I Hate <em>About You</em></Reveal>
      <Reveal className="poem">
        {POEM.map((st, i) => <p key={i}>{st.map((l, j) => <span key={j}>{l}{j < st.length - 1 && <br />}</span>)}</p>)}
      </Reveal>
      <div className="orn">✧ ♡ ✧</div>
    </section>
  )
}
