import { useState } from 'react'
import { GlassCard } from '../components/GlassCard'
import { Modal } from '../components/Modal'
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
  { name: 'lagoon', share: 0.42, p95: 9.1, errors: 3 },
  { name: 'harbor', share: 0.27, p95: 11.4, errors: 0 },
  { name: 'dunes', share: 0.18, p95: 14.8, errors: 7 },
  { name: 'fjord', share: 0.13, p95: 8.2, errors: 1 },
]

export function Dashboard() {
  const [details, setDetails] = useState(false)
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
        <div className="tile-label tile-label-row">
          regions
          <button className="link" onClick={() => setDetails(true)}>
            details
          </button>
        </div>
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

      {details && (
        <Modal title="regions" onClose={() => setDetails(false)}>
          <table className="table">
            <thead>
              <tr>
                <th>region</th>
                <th>share</th>
                <th>p95 ms</th>
                <th>errors</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((r) => (
                <tr key={r.name}>
                  <td>{r.name}</td>
                  <td>{Math.round(r.share * 100)}%</td>
                  <td>{r.p95.toFixed(1)}</td>
                  <td>{r.errors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Modal>
      )}
    </div>
  )
}
