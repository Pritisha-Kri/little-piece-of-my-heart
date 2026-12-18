const hues = [330, 310, 290, 340, 300, 320]
// Photo background: real image if src is set, otherwise a soft gradient placeholder.
export const photoStyle = (i, src) =>
  src
    ? { backgroundImage: `url("${encodeURI(src)}")` }
    : { background: `linear-gradient(${140 + i * 20}deg,hsl(${hues[i % 6]},45%,${38 + (i % 3) * 6}%),hsl(${hues[(i + 2) % 6] - 40},50%,24%))` }
export const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
