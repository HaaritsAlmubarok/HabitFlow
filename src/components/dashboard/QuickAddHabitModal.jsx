import { useEffect, useState } from 'react'
import { Plus, X } from 'lucide-react'
import Button from '../Button.jsx'
import Input from '../Input.jsx'
import { HABIT_CATEGORIES, hasDuplicateHabit } from '../../data/habits.js'

function QuickAddHabitModal({ existingHabits, onAdd, onClose }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState(HABIT_CATEGORIES[0])
  const [error, setError] = useState('')

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('Enter a habit name to continue.')
      return
    }

    if (hasDuplicateHabit(existingHabits, trimmedName)) {
      setError('A habit with this name already exists.')
      return
    }

    onAdd({ name: trimmedName, category })
  }

  return (
    <div
      className="hf-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="quick-add-title"
        aria-modal="true"
        className="hf-modal"
        role="dialog"
      >
        <div className="hf-modal-heading">
          <div>
            <p className="hf-card-eyebrow">START SMALL, STAY STEADY</p>
            <h2 className="hf-section-title" id="quick-add-title">
              Add a habit
            </h2>
          </div>
          <Button
            aria-label="Close dialog"
            className="hf-modal-close"
            icon={X}
            onClick={onClose}
            variant="surface"
          />
        </div>

        <form className="hf-habit-form" onSubmit={handleSubmit}>
          <label className="hf-form-label" htmlFor="habit-name">
            Habit name
          </label>
          <Input
            aria-describedby={error ? 'habit-name-error' : undefined}
            aria-invalid={Boolean(error)}
            autoComplete="off"
            autoFocus
            id="habit-name"
            onChange={(event) => {
              setName(event.target.value)
              setError('')
            }}
            placeholder="e.g. Read for 15 minutes"
            value={name}
          />
          {error && (
            <p className="hf-form-error" id="habit-name-error" role="alert">
              {error}
            </p>
          )}

          <label className="hf-form-label" htmlFor="habit-category">
            Category
          </label>
          <select
            className="hf-select"
            id="habit-category"
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            {HABIT_CATEGORIES.map((habitCategory) => (
              <option key={habitCategory} value={habitCategory}>
                {habitCategory}
              </option>
            ))}
          </select>

          <div className="hf-form-actions">
            <Button className="hf-cancel-button" onClick={onClose} variant="surface">
              Cancel
            </Button>
            <Button icon={Plus} type="submit">
              Add habit
            </Button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default QuickAddHabitModal
