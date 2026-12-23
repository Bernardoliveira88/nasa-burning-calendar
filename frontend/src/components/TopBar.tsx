import type { Region } from '../lib/api'
import { RegionPicker } from './RegionPicker'

const DEMO = import.meta.env.VITE_DEMO_MODE === 'true'

export function TopBar({ regions, value, onRegion }: { regions: Region[]; value: string; onRegion: (id: string) => void }) {
  return (
    <header className="widget topbar">
      <div className="brand">
        <i className="brand-mark" aria-hidden="true" />
        <div className="brand-name">FireCal <span>Amazonia</span></div>
        {DEMO && (
          <span
            title="Interactive browser demo with simulated NASA FIRMS series"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.06em',
              padding: '2px 6px',
              borderRadius: '6px',
              border: '1px solid var(--border-strong)',
              color: 'var(--accent)',
              background: 'rgba(255, 106, 31, 0.1)',
            }}
          >
            DEMO
          </span>
        )}
      </div>
      <RegionPicker regions={regions} value={value} onChange={onRegion} />
    </header>
  )
}
