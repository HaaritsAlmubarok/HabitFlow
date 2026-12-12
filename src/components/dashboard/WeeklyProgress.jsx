import { Target } from 'lucide-react'
import Card from '../Card.jsx'

function WeeklyProgress({ completed, percentage, target }) {
  return (
    <Card className="hf-dashboard-card hf-weekly-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">KEEP YOUR MOMENTUM</p>
          <h2 className="hf-section-title">Weekly Progress</h2>
        </div>
        <span className="hf-section-icon hf-weekly-icon">
          <Target aria-hidden="true" size={18} />
        </span>
      </div>
      <div className="hf-weekly-summary">
        <span className="hf-weekly-count">{completed}</span>
        <span className="hf-weekly-target">of {target} activities</span>
        <strong className="hf-weekly-percent">{percentage}%</strong>
      </div>
      <div
        aria-label="Weekly activity goal progress"
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percentage}
        className="hf-progress-track"
        role="progressbar"
      >
        <span className="hf-progress-fill" style={{ width: `${percentage}%` }} />
      </div>
      <p className="hf-weekly-caption">
        {completed >= target
          ? 'You reached your weekly activity goal!'
          : `${target - completed} more ${
              target - completed === 1 ? 'activity' : 'activities'
            } to reach your goal`}
      </p>
    </Card>
  )
}

export default WeeklyProgress
