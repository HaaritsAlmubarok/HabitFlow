import { useEffect } from 'react'
import { AlertTriangle, Trash2, X } from 'lucide-react'
import Button from '../Button.jsx'

function DeleteHabitModal({ habit, onCancel, onConfirm }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  return (
    <div
      className="hf-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel()
      }}
    >
      <section
        aria-labelledby="delete-habit-title"
        aria-modal="true"
        className="hf-modal hf-delete-modal"
        role="dialog"
      >
        <div className="hf-modal-heading">
          <span className="hf-delete-modal-icon">
            <AlertTriangle aria-hidden="true" size={20} />
          </span>
          <Button
            aria-label="Close confirmation"
            className="hf-modal-close"
            icon={X}
            onClick={onCancel}
            variant="surface"
          />
        </div>
        <h2 className="hf-section-title" id="delete-habit-title">
          Delete this habit?
        </h2>
        <p className="hf-details-description">
          <strong>{habit.name}</strong> and its check-in history will be
          permanently removed.
        </p>
        <div className="hf-form-actions">
          <Button className="hf-cancel-button" onClick={onCancel} variant="surface">
            Cancel
          </Button>
          <Button
            icon={Trash2}
            onClick={onConfirm}
            variant="danger"
          >
            Delete Habit
          </Button>
        </div>
      </section>
    </div>
  )
}

export default DeleteHabitModal
