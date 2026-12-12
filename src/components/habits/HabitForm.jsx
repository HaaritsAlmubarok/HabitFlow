import { useEffect, useState } from 'react'
import { Plus, Save, X } from 'lucide-react'
import { HABIT_CATEGORIES, hasDuplicateHabit } from '../../data/habits.js'
import Button from '../Button.jsx'
import Input from '../Input.jsx'

function HabitForm({ existingHabits, initialHabit, onClose, onSubmit }) {
  const [name, setName] = useState(initialHabit?.name ?? '')
  const [description, setDescription] = useState(initialHabit?.description ?? '')
  const [category, setCategory] = useState(
    initialHabit?.category ?? HABIT_CATEGORIES[0],
  )
  const [frequency, setFrequency] = useState(
    String(initialHabit?.frequencyPerWeek ?? 3),
  )
  const [status, setStatus] = useState(initialHabit?.status ?? 'active')
  const [errors, setErrors] = useState({})
  const isEditing = Boolean(initialHabit)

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
    const parsedFrequency = Number(frequency)
    const nextErrors = {}

    if (!trimmedName) {
      nextErrors.name = 'Habit name is required.'
    } else if (
      hasDuplicateHabit(existingHabits, trimmedName, initialHabit?.id)
    ) {
      nextErrors.name = 'A habit with this name already exists.'
    }

    if (
      !Number.isInteger(parsedFrequency) ||
      parsedFrequency < 1 ||
      parsedFrequency > 7
    ) {
      nextErrors.frequency = 'Frequency must be a whole number from 1 to 7.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmit({
      name: trimmedName,
      description: description.trim(),
      category,
      frequencyPerWeek: parsedFrequency,
      status,
    })
  }

  return (
    <div
      className="hf-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        aria-labelledby="habit-form-title"
        aria-modal="true"
        className="hf-modal hf-habit-form-modal"
        role="dialog"
      >
        <div className="hf-modal-heading">
          <div>
            <p className="hf-card-eyebrow">MAKE IT A ROUTINE</p>
            <h2 className="hf-section-title" id="habit-form-title">
              {isEditing ? 'Edit Habit' : 'Add Habit'}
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

        <form
          className="hf-managed-habit-form"
          noValidate
          onSubmit={handleSubmit}
        >
          <label className="hf-form-label" htmlFor="managed-habit-name">
            Habit Name <span aria-hidden="true">*</span>
          </label>
          <Input
            aria-describedby={errors.name ? 'managed-habit-name-error' : undefined}
            aria-invalid={Boolean(errors.name)}
            autoFocus
            id="managed-habit-name"
            onChange={(event) => {
              setName(event.target.value)
              setErrors((current) => ({ ...current, name: '' }))
            }}
            placeholder="e.g. Read for 15 minutes"
            value={name}
          />
          {errors.name && (
            <p className="hf-form-error" id="managed-habit-name-error" role="alert">
              {errors.name}
            </p>
          )}

          <label className="hf-form-label" htmlFor="managed-habit-description">
            Description
          </label>
          <textarea
            className="hf-textarea"
            id="managed-habit-description"
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What does this habit help you do?"
            rows={3}
            value={description}
          />

          <div className="hf-form-fields-row">
            <div className="hf-form-field">
              <label className="hf-form-label" htmlFor="managed-habit-category">
                Category
              </label>
              <select
                className="hf-select"
                id="managed-habit-category"
                onChange={(event) => setCategory(event.target.value)}
                value={category}
              >
                {HABIT_CATEGORIES.map((habitCategory) => (
                  <option key={habitCategory} value={habitCategory}>
                    {habitCategory}
                  </option>
                ))}
              </select>
            </div>
            <div className="hf-form-field">
              <label className="hf-form-label" htmlFor="habit-frequency">
                Frequency per week
              </label>
              <Input
                aria-describedby={
                  errors.frequency ? 'habit-frequency-error' : undefined
                }
                aria-invalid={Boolean(errors.frequency)}
                id="habit-frequency"
                max="7"
                min="1"
                onChange={(event) => {
                  setFrequency(event.target.value)
                  setErrors((current) => ({ ...current, frequency: '' }))
                }}
                type="number"
                value={frequency}
              />
              {errors.frequency && (
                <p
                  className="hf-form-error"
                  id="habit-frequency-error"
                  role="alert"
                >
                  {errors.frequency}
                </p>
              )}
            </div>
          </div>

          <label className="hf-form-label" htmlFor="managed-habit-status">
            Status
          </label>
          <select
            className="hf-select"
            id="managed-habit-status"
            onChange={(event) => setStatus(event.target.value)}
            value={status}
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>

          <div className="hf-form-actions">
            <Button className="hf-cancel-button" onClick={onClose} variant="surface">
              Cancel
            </Button>
            <Button icon={isEditing ? Save : Plus} type="submit">
              {isEditing ? 'Save Changes' : 'Add Habit'}
            </Button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default HabitForm
