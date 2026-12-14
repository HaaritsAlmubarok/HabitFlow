import { Sprout } from 'lucide-react'

function LoadingAnimation({ label, compact = false, fullScreen = false }) {
  return (
    <div
      aria-live="polite"
      className={`hf-loading-animation${compact ? ' is-compact' : ''}${fullScreen ? ' is-fullscreen' : ''}`}
      role="status"
    >
      <span aria-hidden="true" className="hf-loading-art">
        <span className="hf-loading-orbit hf-loading-orbit-outer" />
        <span className="hf-loading-orbit hf-loading-orbit-inner" />
        <span className="hf-loading-core">
          <Sprout size={compact ? 20 : 29} strokeWidth={1.8} />
        </span>
      </span>
      <span className="hf-loading-label">{label}</span>
    </div>
  )
}

export default LoadingAnimation
