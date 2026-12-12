import { CalendarDays } from 'lucide-react'
import Card from '../Card.jsx'
import { getDateKey } from '../../utils/date.js'

function WeeklyActivityPreview({ days, selectedDateKey, totalCheckIns }) {
  const maxCount = Math.max(0, ...days.map(({ count }) => count))

  return (
    <Card className="hf-daily-week-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">MONDAY – SUNDAY</p>
          <h2 className="hf-section-title">Weekly activity</h2>
        </div>
        <span className="hf-daily-week-icon">
          <CalendarDays aria-hidden="true" size={17} />
        </span>
      </div>
      <div
        aria-label={`Weekly activity, ${totalCheckIns} check-ins`}
        className="hf-week-bars"
      >
        {days.map(({ date, count }) => {
          const dateKey = getDateKey(date)
          const barHeight = maxCount === 0 ? 0 : (count / maxCount) * 100

          return (
            <div
              aria-label={`${date.toLocaleDateString('en-US', { weekday: 'long' })}: ${count} check-ins`}
              className={`hf-week-bar-column${dateKey === selectedDateKey ? ' is-selected' : ''}`}
              key={dateKey}
            >
              <span className="hf-week-bar-count">{count}</span>
              <div className="hf-week-bar-track">
                <span style={{ height: `${barHeight}%` }} />
              </div>
              <span className="hf-week-bar-label">
                {date.toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
            </div>
          )
        })}
      </div>
      <p className="hf-daily-week-caption">
        {totalCheckIns} check-ins this week across your active habits.
      </p>
    </Card>
  )
}

export default WeeklyActivityPreview
