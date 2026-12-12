import { Check, Circle } from 'lucide-react'
import { getHabitCategoryIcon } from '../habits/habitIcons.js'

function DailyHabitItem({ habit, completed, disabled, onToggle }) {
  return (
    <li className={`hf-daily-habit${completed ? ' is-completed' : ''}`}>
      <span className="hf-daily-habit-icon">
        {getHabitCategoryIcon(habit.category, {
          'aria-hidden': true,
          size: 19,
          strokeWidth: 1.8,
        })}
      </span>
      <div className="hf-daily-habit-copy">
        <h3 className="hf-daily-habit-name">{habit.name}</h3>
        <p className="hf-daily-habit-description">
          {habit.description || `${habit.category} habit`}
        </p>
        <span className="hf-daily-habit-frequency">
          {habit.frequencyPerWeek}× / week
        </span>
      </div>
      <div className="hf-daily-habit-action">
        <span className="hf-daily-habit-status">
          {completed ? 'Completed' : 'Pending'}
        </span>
        <button
          aria-checked={completed}
          aria-label={`${completed ? 'Undo check-in for' : 'Mark as done'} ${habit.name}`}
          className="hf-daily-checkbox"
          disabled={disabled}
          onClick={onToggle}
          role="checkbox"
          type="button"
        >
          {completed ? (
            <Check aria-hidden="true" size={17} strokeWidth={2.2} />
          ) : (
            <Circle aria-hidden="true" size={17} strokeWidth={1.7} />
          )}
        </button>
      </div>
    </li>
  )
}

export default DailyHabitItem
