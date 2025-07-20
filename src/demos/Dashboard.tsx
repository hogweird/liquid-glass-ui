import { GlassCard } from '../components/GlassCard'
import { mulberry32 } from '../backdrops/noise'
import { Bars, Sparkline } from './charts'

function walk(seed: number, n: number, base: number, spread: number) {
  const rnd = mulberry32(seed)
  const out: number[] = []
  let v = base
  for (let i = 0; i < n; i++) {
    v += (rnd() - 0.5) * spread
    out.push(Math.max(0, v))
  }
  return out
}

const sessions = walk(3, 32, 1200, 90)
const frameTimes = walk(11, 32, 6.4, 0.9)
const hourly = walk(5, 12, 60, 30)

const regions = [
  { name: 'lagoon', share: 0.42 },
  { name: 'harbor', share: 0.27 },
  { name: 'dunes', share: 0.18 },
  { name: 'fjord', share: 0.13 },
]

export function Dashboard() {
  return (
    <div className="screen dash">
      <GlassCard className="tile">
        <div className="tile-label">sessions</div>
        <div className="tile-value">{Math.round(sessions[sessions.length - 1]).toLocaleString('en')}</div>
        <Sparkline data={sessions} />
      </GlassCard>
      <GlassCard className="tile">
        <div className="tile-label">frame time</div>
        <div className="tile-value">
          {frameTimes[frameTimes.length - 1].toFixed(1)} <small>ms</small>
        </div>
        <Sparkline data={frameTimes} color="#7ef0c1" />
      </GlassCard>
      <GlassCard className="tile">
        <div className="tile-label">draws / hour</div>
        <Bars data={hourly} />
      </GlassCard>
      <GlassCard className="tile tile-wide">
        <div className="tile-label">regions</div>
        {regions.map((r) => (
          <div key={r.name} className="region">
            <span>{r.name}</span>
            <div className="region-bar">
              <div style={{ width: `${r.share * 100}%` }} />
            </div>
            <span>{Math.round(r.share * 100)}%</span>
          </div>
        ))}
      </GlassCard>
    </div>
  )
}
