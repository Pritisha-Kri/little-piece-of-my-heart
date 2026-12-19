import { useRef, useState } from 'react'
import { PASSWORD, PASSWORD_HINT } from '../content'
import Critter from './Critter'
export default function Login({ gone, onUnlock }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)
  const input = useRef(null)
  const submit = e => {
    e.preventDefault()
    if (value.trim().toLowerCase() === PASSWORD.toLowerCase()) return onUnlock()
    setError('That’s not it, my love. Try again ♡')
    setShake(false)
    requestAnimationFrame(() => setShake(true))
  }
  return (
    <div id="login" className={gone ? 'gone' : ''}>
      <h1 className="login-title"><em>Happy Birthday Pratham</em> ❤️</h1>
      <div className="login-body">
        <form className={`card ${shake ? 'shake' : ''}`} onSubmit={submit} onClick={() => input.current?.focus()}>
          <Critter kind="bear" size={52} delay={0.2} className="cat-top" />
          <div className="heart">♥</div>
          <h2>A little piece of my heart</h2>
          <p>This place is only for you. Enter our secret word.</p>
          <input ref={input} value={value} onChange={e => setValue(e.target.value)} type="text" placeholder="Our secret word"
            autoComplete="off" autoCapitalize="none" spellCheck={false} aria-label="Password" style={{ WebkitTextSecurity: 'disc' }} />
          <button className="btn" type="submit">Unlock my heart ♡</button>
          <div id="err" role="alert">{error}</div>
          {PASSWORD_HINT && <div className="hint">{PASSWORD_HINT}</div>}
        </form>
        <div className="login-msg">
          <p>I actually made this website last year for your birthday, and I&apos;ve made a few changes to it this year.</p>
          <p>I had planned a lot of things, but somehow things turned out differently than I expected. Still, I felt like I should at least share this with you.</p>
          <p>A lot of thought, time and feelings went into making this, and I didn&apos;t want all of that to go unseen.</p>
          <p>I hope you don&apos;t feel bad or uncomfortable seeing this. That was never my intention.</p>
          <p>Just something I made with love, and wanted you to see. ❤️</p>
        </div>
      </div>
      <div className="login-note">created in 2025 · modified in 2026</div>
    </div>
  )
}
