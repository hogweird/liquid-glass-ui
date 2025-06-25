import { GlassProvider } from './components/GlassProvider'
import { GlassCard } from './components/GlassCard'
import { blobs } from './backdrops/blobs'

export function App() {
  return (
    <GlassProvider backdrop={blobs}>
      <div className="center">
        <GlassCard style={{ width: 380, padding: 28 }}>
          <h1>liquid glass</h1>
          <p>refraction, rgb split, frost and a highlight that follows the pointer. the text is plain dom on top.</p>
        </GlassCard>
        <GlassCard radius={48} frost={0.1} refraction={40} style={{ width: 180, height: 180 }} />
      </div>
    </GlassProvider>
  )
}
