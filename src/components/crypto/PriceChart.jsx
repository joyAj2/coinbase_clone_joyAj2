/**
 * SVG-based line chart. Green if trending up, red if down.
 * @param {number[]} data - Price data points (oldest to newest)
 * @param {number} [width] - SVG width (default: 100%)
 * @param {number} [height=40] - SVG height
 * @param {string} [className] - Optional wrapper class
 */
function PriceChart({ data, width, height = 40, className = '' }) {
  if (!data || data.length < 2) {
    return <div className={`flex items-center justify-center rounded bg-slate-100 ${className}`} style={{ height, width: width || '100%' }} />
  }

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const padding = range * 0.1
  const chartMin = min - padding
  const chartMax = max + padding
  const chartRange = chartMax - chartMin || 1
  const w = width || 100
  const h = height
  const stepX = (w - 2) / (data.length - 1)

  const points = data
    .map((value, i) => {
      const x = 1 + i * stepX
      const y = h - 1 - ((value - chartMin) / chartRange) * (h - 2)
      return `${x},${y}`
    })
    .join(' ')

  const isUp = data[data.length - 1] >= data[0]
  const stroke = isUp ? '#22c55e' : '#ef4444'

  return (
    <svg
      width={width ? `${width}px` : '100%'}
      height={height}
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      aria-hidden
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export default PriceChart
