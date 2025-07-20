interface SparkProps {
  data: number[]
  color?: string
  height?: number
}

export function Sparkline({ data, color = '#ffffff', height = 56 }: SparkProps) {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const x = (i: number) => (i / (data.length - 1)) * 100
  const y = (v: number) => 38 - ((v - min) / (max - min || 1)) * 34
  const pts = data.map((v, i) => `${x(i).toFixed(2)},${y(v).toFixed(2)}`).join(' ')
  const id = 'spark' + color.slice(1)

  return (
    <svg className="spark" viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height={height}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`0,40 ${pts} 100,40`} fill={`url(#${id})`} />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function Bars({ data }: { data: number[] }) {
  const max = Math.max(...data)
  return (
    <div className="bars">
      {data.map((v, i) => (
        <div key={i} className="bar" style={{ height: `${(v / max) * 100}%` }} />
      ))}
    </div>
  )
}
