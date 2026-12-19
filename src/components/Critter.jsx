import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CRITTER_MESSAGES } from '../content'

const HEART_OFFSETS = [
  { left: '22%', dx: '-18px', dr: '-18deg', delay: '0s' },
  { left: '38%', dx: '-8px', dr: '12deg', delay: '0.07s' },
  { left: '50%', dx: '2px', dr: '-8deg', delay: '0.03s' },
  { left: '64%', dx: '12px', dr: '16deg', delay: '0.1s' },
  { left: '78%', dx: '20px', dr: '-14deg', delay: '0.05s' },
]

function CritterArt({ kind }) {
  const isBunny = kind === 'bunny'
  const isBear = kind === 'bear'
  const isCat = kind === 'cat'

  return (
    <>
      {isBunny && (
        <g>
          {/* Bunny ears */}
          <ellipse cx="36" cy="21" rx="8.5" ry="18" transform="rotate(-8 36 21)" fill="#fbf1e4" stroke="#4a2f3d" strokeOpacity="0.16" strokeWidth="1.4" />
          <ellipse cx="36.5" cy="22" rx="4.5" ry="12" transform="rotate(-8 36.5 22)" fill="#f3b6cf" />
          <ellipse cx="64" cy="21" rx="8.5" ry="18" transform="rotate(8 64 21)" fill="#fbf1e4" stroke="#4a2f3d" strokeOpacity="0.16" strokeWidth="1.4" />
          <ellipse cx="63.5" cy="22" rx="4.5" ry="12" transform="rotate(8 63.5 22)" fill="#f3b6cf" />
        </g>
      )}

      {isBear && (
        <g>
          {/* Bear ears */}
          <circle cx="29" cy="29" r="10.5" fill="#d9c4f2" stroke="#4a2f3d" strokeOpacity="0.16" strokeWidth="1.4" />
          <circle cx="29.5" cy="29.5" r="5.5" fill="#fbf1e4" />
          <circle cx="71" cy="29" r="10.5" fill="#d9c4f2" stroke="#4a2f3d" strokeOpacity="0.16" strokeWidth="1.4" />
          <circle cx="70.5" cy="29.5" r="5.5" fill="#fbf1e4" />
        </g>
      )}

      {isCat && (
        <g>
          {/* Cat tail */}
          <path
            d="M27 78 C13 78, 12 60, 21 57 C25 56, 26 61, 22 63 C18 65, 19 73, 28 73"
            fill="#f7cfe0"
            stroke="#4a2f3d"
            strokeOpacity="0.16"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Cat ears */}
          <path d="M25 41 L24 18 L43 31 Z" fill="#f7cfe0" stroke="#4a2f3d" strokeOpacity="0.16" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M28 37 L27.5 23.5 L39 32 Z" fill="#dcc5f4" />
          <path d="M75 41 L76 18 L57 31 Z" fill="#f7cfe0" stroke="#4a2f3d" strokeOpacity="0.16" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M72 37 L72.5 23.5 L61 32 Z" fill="#dcc5f4" />
        </g>
      )}

      {/* Body */}
      <ellipse
        cx="50"
        cy="73"
        rx="21"
        ry="19"
        fill={isBunny ? '#fbf1e4' : isBear ? '#dfd0f3' : '#f7cfe0'}
        stroke="#4a2f3d"
        strokeOpacity="0.16"
        strokeWidth="1.4"
      />
      {/* Belly patch */}
      <ellipse
        cx="50"
        cy="74.5"
        rx="13.5"
        ry="12.5"
        fill={isBunny ? '#e7d8f7' : '#fbf1e4'}
      />

      {/* Tiny heart on the belly */}
      <path
        d="M50 80.5 C45 77.2, 43.2 74.2, 45 71.9 C46.4 70.1, 48.9 70.5, 50 72.3 C51.1 70.5, 53.6 70.1, 55 71.9 C56.8 74.2, 55 77.2, 50 80.5 Z"
        fill={isCat ? '#c997e6' : '#e88cb3'}
      />

      {/* Left resting arm */}
      <ellipse
        cx="30.5"
        cy="71"
        rx="6"
        ry="9.5"
        transform="rotate(18 30.5 71)"
        fill={isBunny ? '#fbf1e4' : isBear ? '#d9c4f2' : '#f7cfe0'}
        stroke="#4a2f3d"
        strokeOpacity="0.15"
        strokeWidth="1.3"
      />

      {/* Right waving arm */}
      <g data-arm="1">
        <ellipse
          cx="71"
          cy="64"
          rx="6"
          ry="9.5"
          transform="rotate(-48 71 64)"
          fill={isBunny ? '#fbf1e4' : isBear ? '#d9c4f2' : '#f7cfe0'}
          stroke="#4a2f3d"
          strokeOpacity="0.15"
          strokeWidth="1.3"
        />
        <circle cx="75.5" cy="59.5" r="2.6" fill="#f3b6cf" opacity="0.7" />
      </g>

      {/* Feet */}
      <ellipse cx="39" cy="89" rx="7.2" ry="4.5" fill={isBunny ? '#fbf1e4' : isBear ? '#d9c4f2' : '#f7cfe0'} stroke="#4a2f3d" strokeOpacity="0.15" strokeWidth="1.3" />
      <ellipse cx="61" cy="89" rx="7.2" ry="4.5" fill={isBunny ? '#fbf1e4' : isBear ? '#d9c4f2' : '#f7cfe0'} stroke="#4a2f3d" strokeOpacity="0.15" strokeWidth="1.3" />

      {/* Head */}
      <ellipse
        cx="50"
        cy="45.5"
        rx="24.5"
        ry="21.5"
        fill={isBunny ? '#fbf1e4' : isBear ? '#dfd0f3' : '#f7cfe0'}
        stroke="#4a2f3d"
        strokeOpacity="0.16"
        strokeWidth="1.4"
      />

      {/* Muzzle */}
      {(isBear || isCat) && (
        <ellipse cx="50" cy="52.5" rx="10.5" ry="7.8" fill="#fbf1e4" />
      )}

      {/* Pink cheeks */}
      <ellipse cx="32.5" cy="50.5" rx="5.2" ry="3.2" fill="#f29ec0" opacity="0.72" />
      <ellipse cx="67.5" cy="50.5" rx="5.2" ry="3.2" fill="#f29ec0" opacity="0.72" />

      {/* Big blinking eyes */}
      <g data-eyes="1">
        <circle cx="40.5" cy="43" r="4.1" fill="#4a2f3d" />
        <circle cx="39.2" cy="41.4" r="1.45" fill="#ffffff" />
        <circle cx="42.1" cy="44.3" r="0.7" fill="#ffffff" />
        <circle cx="59.5" cy="43" r="4.1" fill="#4a2f3d" />
        <circle cx="58.2" cy="41.4" r="1.45" fill="#ffffff" />
        <circle cx="61.1" cy="44.3" r="0.7" fill="#ffffff" />
      </g>

      {/* Nose & mouth */}
      <ellipse cx="50" cy="49.2" rx="2.6" ry="1.9" fill={isBear ? '#4a2f3d' : '#e88cb3'} />
      <path
        d="M46.2 52.3 Q48.2 54.6 50 52 Q51.8 54.6 53.8 52.3"
        fill="none"
        stroke="#4a2f3d"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cat whiskers */}
      {isCat && (
        <g stroke="#4a2f3d" strokeOpacity="0.48" strokeWidth="1.15" strokeLinecap="round">
          <line x1="23" y1="47.5" x2="31" y2="49" />
          <line x1="22.5" y1="51.5" x2="30.5" y2="51.5" />
          <line x1="77" y1="47.5" x2="69" y2="49" />
          <line x1="77.5" y1="51.5" x2="69.5" y2="51.5" />
        </g>
      )}
    </>
  )
}

export default function Critter({ kind = 'bunny', size = 90, delay = 0, auto = true, className = '' }) {
  const [msg, setMsg] = useState('')
  const [wig, setWig] = useState(false)
  const [bursts, setBursts] = useState([])
  const [bubOffset, setBubOffset] = useState(0)

  const lastMsgRef = useRef('')
  const hideTimerRef = useRef(null)
  const wigTimerRef = useRef(null)
  const autoTimerRef = useRef(null)
  const heartTimerRef = useRef(null)
  const burstIdRef = useRef(0)
  const bubRef = useRef(null)

  const pickMessage = useCallback(() => {
    const pool = CRITTER_MESSAGES.filter(m => m !== lastMsgRef.current)
    const choices = pool.length ? pool : CRITTER_MESSAGES
    const next = choices[Math.floor(Math.random() * choices.length)]
    lastMsgRef.current = next
    return next
  }, [])

  const showBubble = useCallback(() => {
    const next = pickMessage()
    setBubOffset(0)
    setMsg(next)
    clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => setMsg(''), 3600)
  }, [pickMessage])

  useEffect(() => {
    if (!auto) return undefined
    const scheduleNext = () => {
      clearTimeout(autoTimerRef.current)
      if (document.hidden) return
      const wait = 15000 + Math.random() * 15000
      autoTimerRef.current = setTimeout(() => {
        if (!document.hidden) showBubble()
        scheduleNext()
      }, wait)
    }

    const onVisibility = () => {
      if (document.hidden) {
        clearTimeout(autoTimerRef.current)
      } else {
        scheduleNext()
      }
    }

    scheduleNext()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearTimeout(autoTimerRef.current)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [auto, showBubble])

  useEffect(() => () => {
    clearTimeout(hideTimerRef.current)
    clearTimeout(wigTimerRef.current)
    clearTimeout(autoTimerRef.current)
    clearTimeout(heartTimerRef.current)
  }, [])

  useLayoutEffect(() => {
    if (!msg || !bubRef.current) return
    const rect = bubRef.current.getBoundingClientRect()
    const pad = 10
    const maxRight = window.innerWidth - pad
    let shift = 0
    if (rect.left < pad) shift = pad - rect.left
    else if (rect.right > maxRight) shift = maxRight - rect.right
    if (shift !== 0) setBubOffset(Math.round(shift))
  }, [msg])

  const handleClick = e => {
    e.stopPropagation()
    showBubble()

    setWig(false)
    clearTimeout(wigTimerRef.current)
    requestAnimationFrame(() => {
      setWig(true)
      wigTimerRef.current = setTimeout(() => setWig(false), 520)
    })

    const id = ++burstIdRef.current
    setBursts(HEART_OFFSETS.map((h, i) => ({ ...h, key: `${id}-${i}` })))
    clearTimeout(heartTimerRef.current)
    heartTimerRef.current = setTimeout(() => setBursts([]), 1250)
  }

  return (
    <button
      type="button"
      className={`critter ${className}`.trim()}
      onClick={handleClick}
      aria-label={`Cute ${kind}, tap for a sweet message`}
      data-wig={wig ? '1' : undefined}
      style={{ '--csz': `${size}px`, '--cdel': `${delay}s` }}
    >
      {msg && (
        <span
          ref={bubRef}
          className="bub"
          role="status"
          style={{ '--bx': `${bubOffset}px` }}
        >
          {msg}
        </span>
      )}
      {bursts.map(h => (
        <span
          key={h.key}
          className="pk"
          aria-hidden="true"
          style={{
            left: h.left,
            '--dx': h.dx,
            '--dr': h.dr,
            animationDelay: h.delay,
          }}
        >
          ♥
        </span>
      ))}
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        <CritterArt kind={kind} />
      </svg>
    </button>
  )
}
