import {
  Check,
  CircleCheck,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react'
import Button from '../Button.jsx'
import Card from '../Card.jsx'
import { getHabitCategoryIcon } from './habitIcons.js'

function HabitCard({
  habit,
  onDelete,
  onEdit,
  onMarkDone,
  onView,
  todayKey,
  weeklyCheckIns,
}) {
  const isCompletedToday = habit.logs.includes(todayKey)
  const progress = Math.min(
    Math.round((weeklyCheckIns / habit.frequencyPerWeek) * 100),
    100,
  )

  return (
    <Card className="hf-managed-habit-card">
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

      <div className="hf-managed-habit-copy">
        <h2 className="hf-managed-habit-name">{habit.name}</h2>
        <p className="hf-managed-habit-description">
          {habit.description || 'No description added yet.'}
        </p>
        <span className="hf-category-badge">{habit.category}</span>
      </div>

      <div className="hf-managed-habit-metrics">
        <div>
          <strong>{habit.frequencyPerWeek}×</strong>
          <span>per week</span>
        </div>
        <div className="hf-metric-checkins">
          <strong>{habit.logs.length}</strong>
          <span>check-ins</span>
        </div>
      </div>

      <div className="hf-habit-progress-copy">
        <span>This week</span>
        <span>
          {weeklyCheckIns} / {habit.frequencyPerWeek}
        </span>
      </div>
      <div
        aria-label={`${habit.name} weekly progress`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={progress}
        className="hf-habit-progress-track"
        role="progressbar"
      >
        <span
          className="hf-habit-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="hf-managed-habit-actions">
        <Button
          className="hf-habit-action"
          icon={Eye}
          onClick={onView}
          variant="surface"
        >
          View Details
        </Button>
        <Button
          className="hf-habit-action"
          icon={Pencil}
          onClick={onEdit}
          variant="surface"
        >
          Edit Habit
        </Button>
        <Button
          className="hf-habit-action hf-habit-delete-action"
          icon={Trash2}
          onClick={onDelete}
          variant="surface"
        >
          Delete Habit
        </Button>
        <Button
          className={`hf-habit-action hf-habit-checkin-action${isCompletedToday ? ' is-done' : ''}`}
          disabled={habit.status !== 'active'}
          icon={isCompletedToday ? Check : CircleCheck}
          onClick={onMarkDone}
          variant={isCompletedToday ? 'surface' : 'primary'}
        >
          {habit.status === 'archived'
            ? 'Archived'
            : isCompletedToday
              ? 'Done Today'
              : 'Mark as Done'}
        </Button>
      </div>
    </Card>
  )
}

export default HabitCard
