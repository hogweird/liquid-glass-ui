import { useEffect, useRef, useState } from 'react'
import { GlassCard } from '../components/GlassCard'
import { icons } from '../components/icons'

const tracks = [
  { title: 'Neon Lagoon', artist: 'The Placeholder Tapes', length: 214, art: ['#ff3d7f', '#6a3dff'] },
  { title: 'Soft Static', artist: 'Mono Lisa', length: 187, art: ['#18d6c0', '#2d4bff'] },
  { title: 'Refraction Index', artist: 'Low Poly Choir', length: 243, art: ['#ffb13d', '#ff3d5a'] },
  { title: 'Night Bus 7', artist: 'The Placeholder Tapes', length: 169, art: ['#3d8bff', '#120a3d'] },
  { title: 'Chromatic', artist: 'Kilohertz Garden', length: 201, art: ['#c43dff', '#ffe23d'] },
]

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function Art({ colors, size }: { colors: string[]; size: number }) {
  const [a, b] = colors
  return (
    <div
      className="art"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 28%, ${a}, transparent 62%), conic-gradient(from 210deg, ${a}, ${b}, ${a})`,
      }}
    />
  )
}

export function Player() {
  const [index, setIndex] = useState(0)
  const [pos, setPos] = useState(0)
  const [playing, setPlaying] = useState(false)
  const track = tracks[index]
  const barRef = useRef<HTMLDivElement>(null)

  const seek = (clientX: number) => {
    const r = barRef.current!.getBoundingClientRect()
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width))
    setPos(f * track.length)
  }

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setPos((p) => p + 0.25), 250)
    return () => clearInterval(id)
  }, [playing])

  useEffect(() => {
    if (pos >= track.length) {
      setIndex((i) => (i + 1) % tracks.length)
      setPos(0)
    }
  }, [pos, track.length])

  const go = (d: number) => {
    setIndex((i) => (i + d + tracks.length) % tracks.length)
    setPos(0)
  }

  return (
    <div className="screen player">
      <GlassCard radius={32} className="player-main">
        <Art colors={track.art} size={260} />
        <div className="player-meta">
          <div className="player-title">{track.title}</div>
          <div className="player-artist">{track.artist}</div>
        </div>
        <div
          ref={barRef}
          className="progress-hit"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            seek(e.clientX)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) seek(e.clientX)
          }}
        >
          <div className="progress">
            <div className="progress-fill" style={{ width: `${(pos / track.length) * 100}%` }} />
          </div>
        </div>
        <div className="progress-times">
          <span>{fmt(pos)}</span>
          <span>-{fmt(track.length - pos)}</span>
        </div>
        <div className="controls">
          <button className="ctl" onClick={() => go(-1)} aria-label="previous">
            {icons.prev}
          </button>
          <button className="ctl ctl-big" onClick={() => setPlaying((p) => !p)} aria-label="play/pause">
            {playing ? icons.pause : icons.play}
          </button>
          <button className="ctl" onClick={() => go(1)} aria-label="next">
            {icons.next}
          </button>
        </div>
      </GlassCard>

      <GlassCard radius={24} frost={0.8} className="queue">
        <div className="queue-head">up next</div>
        {tracks.map((t, i) => (
          <button
            key={t.title}
            className={'queue-row' + (i === index ? ' is-current' : '')}
            onClick={() => {
              setIndex(i)
              setPos(0)
            }}
          >
            <Art colors={t.art} size={36} />
            <span className="queue-text">
              <span>{t.title}</span>
              <small>{t.artist}</small>
            </span>
            <small>{fmt(t.length)}</small>
          </button>
        ))}
      </GlassCard>
    </div>
  )
}
