import { Sparkles } from 'lucide-react'
import Card from '../Card.jsx'

function getMotivationalMessage(percentage, total) {
  if (total === 0) return 'Add a habit to start building your daily rhythm.'
  if (percentage === 100) return 'Amazing work — you completed every habit today!'
  if (percentage >= 70) return 'You are so close. Keep your momentum going!'
  if (percentage > 0) return 'Every small step counts. Keep showing up!'
  return 'A fresh start is waiting. Pick one habit and begin.'
}

function DailyProgressCard({ completed, total, percentage }) {
  return (
    <Card className="hf-daily-progress-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">YOUR MOMENTUM</p>
          <h2 className="hf-section-title">Daily progress</h2>
        </div>
        <span className="hf-daily-progress-sparkle">
          <Sparkles aria-hidden="true" size={17} />
        </span>
      </div>
      <div className="hf-daily-progress-content">
        <div
          aria-label={`${percentage}% of today's habits completed`}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={percentage}
          className="hf-daily-progress-ring"
          role="progressbar"
          style={{
            background: `conic-gradient(#8db8a2 ${percentage * 3.6}deg, rgba(211, 222, 230, 0.62) 0deg)`,
          }}
        >
          <span>
            <strong>{percentage}%</strong>
            <small>complete</small>
          </span>
        </div>
        <div className="hf-daily-progress-copy">
          <p className="hf-daily-progress-count">
            <strong>{completed}</strong> of {total} habits
          </p>
          <p className="hf-daily-progress-message">
            {getMotivationalMessage(percentage, total)}
          </p>
        </div>
      </div>
    </Card>
  )
}

export default DailyProgressCard
