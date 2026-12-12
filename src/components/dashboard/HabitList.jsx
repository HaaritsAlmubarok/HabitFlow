import { Check, CircleCheck, Plus } from 'lucide-react'
import Button from '../Button.jsx'
import Card from '../Card.jsx'

function HabitList({ habits, onAddHabit, onToggleCompletion, todayKey }) {
  return (
    <Card className="hf-dashboard-card hf-habits-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">BUILD YOUR ROUTINE</p>
          <h2 className="hf-section-title">Today&apos;s Habits</h2>
        </div>
        <Button
          aria-label="Add a habit"
          className="hf-inline-add-button"
          icon={Plus}
          onClick={onAddHabit}
          variant="surface"
        />
      </div>

      {habits.length > 0 ? (
        <ul className="hf-habit-list">
          {habits.map((habit) => {
            const isCompleted = habit.logs.includes(todayKey)

            return (
              <li className="hf-habit-row" key={habit.id}>
                <span className={`hf-habit-status${isCompleted ? ' is-done' : ''}`}>
                  {isCompleted ? (
                    <CircleCheck aria-label="Completed" size={20} />
                  ) : (
                    <span aria-label="Not completed" className="hf-status-empty" />
                  )}
                </span>
                <div className="hf-habit-info">
                  <p className={`hf-habit-name${isCompleted ? ' is-done' : ''}`}>
                    {habit.name}
                  </p>
                  <span className="hf-category-badge">{habit.category}</span>
                </div>
                <Button
                  aria-label={
                    isCompleted
                      ? `Undo ${habit.name}`
                      : `Mark ${habit.name} as done`
                  }
                  className={`hf-done-button${isCompleted ? ' is-done' : ''}`}
                  icon={isCompleted ? Check : CircleCheck}
                  onClick={() => onToggleCompletion(habit.id)}
                  variant="surface"
                >
                  <span>{isCompleted ? 'Done' : 'Mark as done'}</span>
                </Button>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="hf-empty-habits">
          <p>No habits yet. Add one to get started.</p>
          <Button icon={Plus} onClick={onAddHabit}>
            Add your first habit
          </Button>
        </div>
      )}
    </Card>
  )
}

export default HabitList
