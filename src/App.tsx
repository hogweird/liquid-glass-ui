import { GlassProvider } from './components/GlassProvider'
import { GlassCard } from './components/GlassCard'
import { Dock, type DockItem } from './components/Dock'
import { icons } from './components/icons'
import { Toolbar } from './components/Toolbar'
import { backdrops } from './backdrops'
import { useState } from 'react'

const dockItems: DockItem[] = [
  { id: 'music', label: 'Music', icon: icons.music, color: 'linear-gradient(160deg,#ff6a88,#ff2d55)' },
  { id: 'photos', label: 'Photos', icon: icons.photos, color: 'linear-gradient(160deg,#ffd36a,#ff8a3d)' },
  { id: 'mail', label: 'Mail', icon: icons.mail, color: 'linear-gradient(160deg,#6ac8ff,#2d7dff)' },
  { id: 'files', label: 'Files', icon: icons.folder, color: 'linear-gradient(160deg,#7ef0c1,#1fb57f)' },
  { id: 'night', label: 'Night', icon: icons.moon, color: 'linear-gradient(160deg,#a08bff,#5a3dff)' },
  { id: 'settings', label: 'Settings', icon: icons.settings, color: 'linear-gradient(160deg,#c4c9d4,#7d8494)' },
]

export function App() {
  const [bd, setBd] = useState('blobs')
  return (
    <GlassProvider backdrop={backdrops[bd]}>
      <Toolbar
        className="topbar"
        items={Object.keys(backdrops).map((id) => ({ id, label: id }))}
        value={bd}
        onChange={setBd}
      />
      <div className="center">
        <GlassCard style={{ width: 380, padding: 28 }}>
          <h1>liquid glass</h1>
          <p>refraction, rgb split, frost and a highlight that follows the pointer. the text is plain dom on top.</p>
        </GlassCard>
        <GlassCard radius={48} frost={0.1} refraction={40} style={{ width: 180, height: 180 }} />
      </div>
      <Dock items={dockItems} />
    </GlassProvider>
  )
}
