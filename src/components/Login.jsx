import { useRef, useState } from 'react'
import { PASSWORD, PASSWORD_HINT } from '../content'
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
      <h1 className="login-title">Pratham <em>&amp;</em> Pritisha</h1>
      <form className={`card ${shake ? 'shake' : ''}`} onSubmit={submit} onClick={() => input.current?.focus()}>
        <div className="heart">♥</div>
        <h2>A little piece of my heart</h2>
        <p>This place is only for you. Enter our secret word.</p>
        <input ref={input} value={value} onChange={e => setValue(e.target.value)} type="text" placeholder="Our secret word"
          autoComplete="off" autoCapitalize="none" spellCheck={false} aria-label="Password" style={{ WebkitTextSecurity: 'disc' }} />
        <button className="btn" type="submit">Unlock my heart ♡</button>
        <div id="err" role="alert">{error}</div>
        {PASSWORD_HINT && <div className="hint">{PASSWORD_HINT}</div>}
      </form>
      <div className="login-note">created in 2025 · modified in 2026</div>
    </div>
  )
}
