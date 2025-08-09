import { useEffect, useState } from 'react'
import { GlassCard } from '../components/GlassCard'
import { icons } from '../components/icons'

function useNow(ms: number) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), ms)
    return () => clearInterval(id)
  }, [ms])
  return now
}

const notes = [
  {
    app: 'Plant Pal',
    color: '#1fb57f',
    ago: '9m',
    title: 'The fern is thirsty again',
    body: 'Last watered 6 days ago.',
  },
  {
    app: 'Build Bot',
    color: '#2d7dff',
    ago: '24m',
    title: 'glass-shader #212 passed',
    body: '3 jobs, 1m 48s',
  },
  {
    app: 'Weather',
    color: '#ff8a3d',
    ago: '1h',
    title: 'Light rain from 18:00',
    body: 'Take the umbrella, 14 degrees.',
  },
  {
    app: 'Mira',
    color: '#c43dff',
    ago: '2h',
    title: 'still on for friday?',
    body: 'bring the projector pls',
  },
]

export function LockScreen() {
  const now = useNow(1000)
  return (
    <div className="screen lock">
      <div className="lock-date">
        {now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      </div>
      <div className="lock-time">
        {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
      </div>

      <div className="notes">
        {notes.map((n) => (
          <GlassCard key={n.title} radius={22} frost={0.75} refraction={16} className="note">
            <div className="note-icon" style={{ background: n.color }}>
              {n.app[0]}
            </div>
            <div className="note-text">
              <div className="note-head">
                <span>{n.app}</span>
                <span>{n.ago}</span>
              </div>
              <strong>{n.title}</strong>
              <div>{n.body}</div>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard radius={26} frost={0.3} refraction={20} className="lock-btn lock-btn-left" role="button">
        {icons.torch}
      </GlassCard>
      <GlassCard radius={28} frost={0.4} className="unlock">
        <span>swipe up to unlock</span>
      </GlassCard>
      <GlassCard radius={26} frost={0.3} refraction={20} className="lock-btn lock-btn-right" role="button">
        {icons.camera}
      </GlassCard>
    </div>
  )
}
