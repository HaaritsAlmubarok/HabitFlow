import { CalendarDays } from 'lucide-react'
import Card from '../Card.jsx'

function DailyBreakdown({ days, todayKey }) {
  return (
    <Card className="hf-daily-breakdown-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">YOUR CONSISTENCY</p>
          <h2 className="hf-section-title">Daily breakdown</h2>
        </div>
        <span className="hf-goal-card-icon">
          <CalendarDays aria-hidden="true" size={17} />
        </span>
      </div>
      <ul className="hf-daily-breakdown-list">
        {days.map(({ date, dateKey, count }) => {
          const isToday = dateKey === todayKey

          return (
            <li
              className={`hf-daily-breakdown-row${isToday ? ' is-today' : ''}`}
              key={dateKey}
            >
              <span className="hf-breakdown-date">
                {date.toLocaleDateString('en-US', { day: 'numeric' })}
              </span>
              <div className="hf-breakdown-day-copy">
                <strong>
                  {date.toLocaleDateString('en-US', { weekday: 'long' })}
                </strong>
                {isToday && <span>Today</span>}
              </div>
              <span className="hf-breakdown-count">
                {count} {count === 1 ? 'activity' : 'activities'}
              </span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export default DailyBreakdown
