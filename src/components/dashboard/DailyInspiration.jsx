import {
  CheckCircle2,
  Circle,
  LoaderCircle,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import Button from '../Button.jsx'
import Card from '../Card.jsx'
import useDailyInspiration from '../../hooks/useDailyInspiration.js'

function DailyInspiration() {
  const { items, isLoading, error, isFallback, retry } = useDailyInspiration()

  return (
    <Card className="hf-dashboard-card hf-inspiration-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">A LITTLE SPARK FOR TODAY</p>
          <h2 className="hf-section-title">Daily Inspiration</h2>
        </div>
        <span className="hf-inspiration-heading-icon">
          <Sparkles aria-hidden="true" size={17} />
        </span>
      </div>
      <p className="hf-inspiration-description">
        Small ideas to help make today a little brighter.
      </p>

      {isLoading ? (
        <div aria-live="polite" className="hf-inspiration-loading" role="status">
          <LoaderCircle
            aria-hidden="true"
            className="hf-inspiration-spinner"
            size={18}
          />
          <span>Loading inspiration...</span>
        </div>
      ) : (
        <>
          <div className="hf-inspiration-count" aria-live="polite">
            {isFallback
              ? `${items.length} local suggestions`
              : `${items.length} activities received`}
          </div>

          {error && (
            <div className="hf-inspiration-error" role="alert">
              <p>{error}</p>
              <Button
                className="hf-inspiration-retry"
                icon={RefreshCw}
                onClick={retry}
                variant="surface"
              >
                Try Again
              </Button>
            </div>
          )}

          {isFallback && (
            <p className="hf-inspiration-fallback-note">
              These suggestions are stored locally and do not affect your habits.
            </p>
          )}

          {items.length > 0 ? (
            <ul className="hf-inspiration-list">
              {items.map((item) => {
                return (
                  <li className="hf-inspiration-item" key={item.id}>
                    <span
                      className={`hf-inspiration-status-icon${item.completed ? ' is-completed' : ''}`}
                    >
                      {item.completed ? (
                        <CheckCircle2
                          aria-hidden="true"
                          size={17}
                          strokeWidth={1.8}
                        />
                      ) : (
                        <Circle
                          aria-hidden="true"
                          size={17}
                          strokeWidth={1.8}
                        />
                      )}
                    </span>
                    <span className="hf-inspiration-item-copy">
                      <span className="hf-inspiration-title">{item.title}</span>
                      <span
                        className={`hf-inspiration-status${item.completed ? ' is-completed' : ''}`}
                      >
                        {item.completed ? 'Completed' : 'Pending'}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="hf-inspiration-empty">
              No inspiration activities were returned. Try again in a moment.
            </p>
          )}
        </>
      )}
    </Card>
  )
}

export default DailyInspiration
