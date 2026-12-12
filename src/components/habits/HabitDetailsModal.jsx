import { useEffect } from 'react'
import { CalendarCheck2, Check, Clock3, Pencil, X } from 'lucide-react'
import Button from '../Button.jsx'

function HabitDetailsModal({ habit, onClose, onEdit, weeklyCheckIns }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="hf-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="habit-details-title"
        aria-modal="true"
        className="hf-modal hf-habit-details-modal"
        role="dialog"
      >
        <div className="hf-modal-heading">
          <div>
            <p className="hf-card-eyebrow">HABIT DETAILS</p>
            <h2 className="hf-section-title" id="habit-details-title">
              {habit.name}
            </h2>
          </div>
          <Button
            aria-label="Close details"
            className="hf-modal-close"
            icon={X}
            onClick={onClose}
            variant="surface"
          />
        </div>

        <p className="hf-details-description">
          {habit.description || 'No description added yet.'}
        </p>
        <span className={`hf-habit-state hf-habit-state-${habit.status}`}>
          {habit.status}
        </span>

        <div className="hf-details-metrics">
          <div className="hf-detail-metric">
            <CalendarCheck2 aria-hidden="true" size={18} />
            <span>Weekly target</span>
            <strong>{habit.frequencyPerWeek} times</strong>
          </div>
          <div className="hf-detail-metric">
            <Check aria-hidden="true" size={18} />
            <span>Total check-ins</span>
            <strong>{habit.logs.length}</strong>
          </div>
          <div className="hf-detail-metric">
            <Clock3 aria-hidden="true" size={18} />
            <span>This week</span>
            <strong>{weeklyCheckIns}</strong>
          </div>
        </div>

        <div className="hf-form-actions">
          <Button className="hf-cancel-button" onClick={onClose} variant="surface">
            Close
          </Button>
          <Button
            icon={Pencil}
            onClick={onEdit}
            type="button"
          >
            Edit Habit
          </Button>
        </div>
      </section>
    </div>
  )
}

export default HabitDetailsModal
