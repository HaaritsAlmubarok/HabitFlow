import { Award, Check, PencilLine, Target } from 'lucide-react'
import Button from '../Button.jsx'
import Card from '../Card.jsx'

function WeeklyGoalOverview({
  target,
  completed,
  percentage,
  progressAboveHalf,
  remaining,
  achieved,
  onUpdateGoal,
}) {
  return (
    <Card className="hf-goal-overview">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">YOUR WEEKLY INTENTION</p>
          <h2 className="hf-section-title">Weekly goal overview</h2>
        </div>
        <Button
          className="hf-update-goal-button"
          icon={PencilLine}
          onClick={onUpdateGoal}
          variant="surface"
        >
          Update Goal
        </Button>
      </div>

      <div className="hf-goal-metrics">
        <div className="hf-goal-metric">
          <span className="hf-goal-metric-icon hf-goal-icon-blue">
            <Target aria-hidden="true" size={17} />
          </span>
          <span className="hf-goal-metric-label">Weekly target</span>
          <strong>{target}</strong>
          <small>activities</small>
        </div>
        <div className="hf-goal-metric">
          <span className="hf-goal-metric-icon hf-goal-icon-green">
            <Check aria-hidden="true" size={17} />
          </span>
          <span className="hf-goal-metric-label">Completed</span>
          <strong>{completed}</strong>
          <small>activities</small>
        </div>
        <div className="hf-goal-metric">
          <span className="hf-goal-metric-icon hf-goal-icon-violet">
            <Award aria-hidden="true" size={17} />
          </span>
          <span className="hf-goal-metric-label">Remaining</span>
          <strong>{remaining}</strong>
          <small>{achieved ? 'goal achieved' : 'to reach your goal'}</small>
        </div>
      </div>

      <div className="hf-goal-progress-heading">
        <span>Weekly progress</span>
        <strong>{percentage}%</strong>
      </div>
      <div
        aria-label={`Weekly goal progress: ${completed} of ${target} activities`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percentage}
        className="hf-goal-progress-track"
        role="progressbar"
      >
        <span
          className="hf-goal-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="hf-goal-progress-foot">
        <span>{completed} activities completed</span>
        <span>{target} activity target</span>
      </div>

      <div
        className={`hf-goal-message${achieved ? ' is-achieved' : ''}`}
        role="status"
      >
        <span className="hf-goal-message-icon">
          <Award aria-hidden="true" size={17} />
        </span>
        <p>
          {achieved
            ? 'Congratulations! You reached your weekly goal!'
            : progressAboveHalf
              ? 'Great progress! Keep going!'
              : 'Every small step counts.'}
        </p>
        {achieved && <strong>GOAL ACHIEVED</strong>}
      </div>
    </Card>
  )
}

export default WeeklyGoalOverview
