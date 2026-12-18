import { useMemo } from 'react'
export default function Sky() {
  const stars = useMemo(() => Array.from({ length: 70 }, () => ({
    left: Math.random() * 100, top: Math.random() * 100, delay: Math.random() * 4, scale: 0.5 + Math.random(),
  })), [])
  return (
    <div className="sky" aria-hidden="true">
      {stars.map((s, i) => <i key={i} className="star" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s`, transform: `scale(${s.scale})` }} />)}
    </div>
  )
}
