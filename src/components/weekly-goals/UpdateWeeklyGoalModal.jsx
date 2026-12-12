import { useEffect, useState } from 'react'
import { Save, X } from 'lucide-react'
import Button from '../Button.jsx'
import Input from '../Input.jsx'

function UpdateWeeklyGoalModal({ currentGoal, onClose, onSave }) {
  const [goal, setGoal] = useState(String(currentGoal))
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
    const parsedGoal = Number(goal)

    if (!goal.trim() || !Number.isFinite(parsedGoal) || parsedGoal <= 0) {
      setError('Enter a number greater than 0.')
      return
    }

    onSave(parsedGoal)
  }

  return (
    <div
      className="hf-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="weekly-goal-modal-title"
        aria-modal="true"
        className="hf-modal hf-update-goal-modal"
        role="dialog"
      >
        <div className="hf-modal-heading">
          <div>
            <p className="hf-card-eyebrow">A LITTLE PROGRESS, EVERY WEEK</p>
            <h2 className="hf-section-title" id="weekly-goal-modal-title">
              Update weekly goal
            </h2>
          </div>
          <Button
            aria-label="Close form"
            className="hf-modal-close"
            icon={X}
            onClick={onClose}
            variant="surface"
          />
        </div>

        <form className="hf-update-goal-form" noValidate onSubmit={handleSubmit}>
          <label className="hf-form-label" htmlFor="weekly-goal-input">
            Activities per week
          </label>
          <Input
            aria-describedby={error ? 'weekly-goal-error' : undefined}
            aria-invalid={Boolean(error)}
            autoFocus
            id="weekly-goal-input"
            min="0.01"
            onChange={(event) => {
              setGoal(event.target.value)
              setError('')
            }}
            placeholder="e.g. 20"
            step="any"
            type="number"
            value={goal}
          />
          {error && (
            <p className="hf-form-error" id="weekly-goal-error" role="alert">
              {error}
            </p>
          )}
          <div className="hf-form-actions">
            <Button icon={Save} type="submit">
              Save Goal
            </Button>
            <Button onClick={onClose} variant="surface">
              Cancel
            </Button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default UpdateWeeklyGoalModal
