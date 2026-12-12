import { Activity } from 'lucide-react'
import Card from '../Card.jsx'

function WeeklyActivityChart({ days, todayKey }) {
  const maxCount = Math.max(0, ...days.map(({ count }) => count))

  return (
    <Card className="hf-weekly-activity-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">MONDAY – SUNDAY</p>
          <h2 className="hf-section-title">Weekly activity</h2>
        </div>
        <span className="hf-goal-card-icon">
          <Activity aria-hidden="true" size={17} />
        </span>
      </div>
      <div className="hf-weekly-activity-chart">
        {days.map(({ date, dateKey, count }) => {
          const isToday = dateKey === todayKey
          const barHeight = maxCount === 0 ? 0 : (count / maxCount) * 100

          return (
            <div
              aria-label={`${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}: ${count} check-ins${isToday ? ', today' : ''}`}
              className={`hf-weekly-activity-day${isToday ? ' is-today' : ''}`}
              key={dateKey}
            >
              <span className="hf-weekly-activity-count">{count}</span>
              <div className="hf-weekly-activity-track">
                <span style={{ height: `${barHeight}%` }} />
              </div>
              <strong>
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </strong>
              <span className="hf-weekly-activity-date">
                {date.toLocaleDateString('en-US', { day: 'numeric' })}
              </span>
              {isToday && <span className="hf-weekly-today-label">Today</span>}
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export default WeeklyActivityChart
