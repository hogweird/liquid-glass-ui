import { useEffect, useState, type ReactNode } from 'react'
import { GlassProvider } from './components/GlassProvider'
import { Dock, type DockItem } from './components/Dock'
import { Toolbar } from './components/Toolbar'
import { icons } from './components/icons'
import { blobs } from './backdrops/blobs'
import { testcard } from './backdrops/testcard'
import { grid } from './backdrops/grid'
import { aurora } from './backdrops/aurora'
import type { Backdrop } from './backdrops/types'
import { Player } from './demos/Player'
import { Sandbox } from './demos/Sandbox'
import { Dashboard } from './demos/Dashboard'
import { LockScreen } from './demos/LockScreen'

const dockItems: DockItem[] = [
  { id: 'music', label: 'Music', icon: icons.music, color: 'linear-gradient(160deg,#ff6a88,#ff2d55)' },
  { id: 'photos', label: 'Photos', icon: icons.photos, color: 'linear-gradient(160deg,#ffd36a,#ff8a3d)' },
  { id: 'mail', label: 'Mail', icon: icons.mail, color: 'linear-gradient(160deg,#6ac8ff,#2d7dff)' },
  { id: 'files', label: 'Files', icon: icons.folder, color: 'linear-gradient(160deg,#7ef0c1,#1fb57f)' },
  { id: 'night', label: 'Night', icon: icons.moon, color: 'linear-gradient(160deg,#a08bff,#5a3dff)' },
  {
    id: 'settings',
    label: 'Settings',
    icon: icons.settings,
    color: 'linear-gradient(160deg,#c4c9d4,#7d8494)',
  },
]

interface Screen {
  backdrop: Backdrop
  view: () => ReactNode
  dock?: boolean
}

const screens: Record<string, Screen> = {
  player: { backdrop: blobs, view: () => <Player /> },
  dashboard: { backdrop: grid, view: () => <Dashboard /> },
  lock: { backdrop: aurora, view: () => <LockScreen />, dock: false },
  sandbox: { backdrop: testcard, view: () => <Sandbox /> },
}

function useHashScreen(fallback: string) {
  const read = () => {
    const h = location.hash.slice(1)
    return h in screens ? h : fallback
  }
  const [id, setId] = useState(read)
  useEffect(() => {
    const on = () => setId(read())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return [id, (next: string) => (location.hash = next)] as const
}

export function App() {
  const [id, go] = useHashScreen('player')
  const screen = screens[id]
  return (
    <GlassProvider backdrop={screen.backdrop}>
      <Toolbar
        className="topbar"
        items={Object.keys(screens).map((s) => ({ id: s, label: s }))}
        value={id}
        onChange={go}
      />
      {screen.view()}
      {screen.dock !== false && <Dock items={dockItems} />}
    </GlassProvider>
  )
}
