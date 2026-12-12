import { CircleCheck } from 'lucide-react'
import Card from '../Card.jsx'
import { getHabitCategoryIcon } from '../habits/habitIcons.js'

function HabitPerformanceList({ habits, hasActivity }) {
  return (
    <Card className="hf-statistics-card hf-habit-performance-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">ACTIVE ROUTINES</p>
          <h2 className="hf-section-title">Habit Performance</h2>
        </div>
      </div>
      {habits.length > 0 ? (
        <>
          {!hasActivity && (
            <p className="hf-performance-empty-note" role="status">
              No check-ins in this period yet. Active habits are shown with 0%
              progress.
            </p>
          )}
          <ul className="hf-performance-list">
            {habits.map((habit, index) => (
              <li className="hf-performance-item" key={habit.id}>
                <span className="hf-performance-rank">{index + 1}</span>
                <span className="hf-performance-icon">
                  {getHabitCategoryIcon(habit.category, {
                    'aria-hidden': true,
                    size: 17,
                    strokeWidth: 1.8,
                  })}
                </span>
                <div className="hf-performance-main">
                  <div className="hf-performance-heading">
                    <div className="hf-performance-name-wrap">
                      <strong className="hf-performance-name">{habit.name}</strong>
                      <span className="hf-performance-category">
                        {habit.category}
                      </span>
                    </div>
                    <span className="hf-performance-percent">
                      {habit.percentage}%
                    </span>
                  </div>
                  <div
                    aria-label={`${habit.name}: ${habit.percentage}% period target achievement`}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={Math.min(habit.percentage, 100)}
                    className="hf-performance-track"
                    role="progressbar"
                  >
                    <span
                      style={{
                        width: `${Math.min(habit.percentage, 100)}%`,
                      }}
                    />
                  </div>
                  <div className="hf-performance-meta">
                    <span>
                      {habit.totalCheckIns}{' '}
                      {habit.totalCheckIns === 1 ? 'check-in' : 'check-ins'}
                    </span>
                    <span>{habit.frequencyPerWeek}× weekly target</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="hf-stat-chart-empty">
          <CircleCheck aria-hidden="true" size={23} />
          <p>No active habits yet.</p>
          <span>Add or reactivate a habit to see its performance.</span>
        </div>
      )}
    </Card>
  )
}

export default HabitPerformanceList
