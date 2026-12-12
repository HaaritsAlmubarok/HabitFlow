import { ArrowLeft, CalendarCheck2, Check, Clock3 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Card from '../components/Card.jsx'
import { getHabitCategoryIcon } from '../components/habits/habitIcons.js'
import useHabits from '../hooks/useHabits.js'
import NotFound from './NotFound.jsx'

function HabitDetail() {
  const { id } = useParams()
  const [habits] = useHabits()
  const habit = habits.find((item) => item.id === id)

  if (!habit) return <NotFound />

  const recentLogs = [...new Set(habit.logs)].sort().reverse().slice(0, 7)

  return (
    <section className="hf-page hf-habit-detail-page">
      <Link className="hf-card-link" to="/explore">
        <ArrowLeft aria-hidden="true" size={16} />
        Back to My Habits
      </Link>

      <Card className="hf-habit-detail-card">
        <div className="hf-managed-habit-heading">
          <span className="hf-managed-habit-icon">
            {getHabitCategoryIcon(habit.category, {
              'aria-hidden': true,
              size: 20,
              strokeWidth: 1.8,
            })}
          </span>
          <span className={`hf-habit-state hf-habit-state-${habit.status}`}>
            {habit.status}
          </span>
        </div>
        <p className="hf-page-eyebrow">{habit.category}</p>
        <h1 className="hf-page-title">{habit.name}</h1>
        <p className="hf-page-description">
          {habit.description || 'No description added yet.'}
        </p>

        <div className="hf-details-metrics">
          <div className="hf-detail-metric">
            <CalendarCheck2 aria-hidden="true" size={18} />
            <span>Weekly target</span>
            <strong>{habit.frequencyPerWeek} times</strong>
          </div>
          <div className="hf-detail-metric">
            <Check aria-hidden="true" size={18} />
            <span>Total check-ins</span>
            <strong>{new Set(habit.logs).size}</strong>
          </div>
          <div className="hf-detail-metric">
            <Clock3 aria-hidden="true" size={18} />
            <span>Status</span>
            <strong>{habit.status}</strong>
          </div>
        </div>

        <div className="hf-habit-detail-history">
          <h2 className="hf-section-title">Recent activity</h2>
          {recentLogs.length > 0 ? (
            <ul>
              {recentLogs.map((dateKey) => (
                <li key={dateKey}>
                  <Check aria-hidden="true" size={16} />
                  {new Date(`${dateKey}T12:00:00`).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </li>
              ))}
            </ul>
          ) : (
            <p className="hf-page-description">
              No check-ins yet. Your activity will appear here.
            </p>
          )}
        </div>

        <Link className="hf-button hf-button-primary" to="/manage">
          Manage habits
        </Link>
      </Card>
    </section>
  )
}

export default HabitDetail
