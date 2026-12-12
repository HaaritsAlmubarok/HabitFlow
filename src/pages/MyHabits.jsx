import { useState } from 'react'
import { Plus, RotateCcw, Search } from 'lucide-react'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import DeleteHabitModal from '../components/habits/DeleteHabitModal.jsx'
import HabitCard from '../components/habits/HabitCard.jsx'
import HabitDetailsModal from '../components/habits/HabitDetailsModal.jsx'
import HabitForm from '../components/habits/HabitForm.jsx'
import { createHabit, HABIT_CATEGORIES, hasDuplicateHabit } from '../data/habits.js'
import useHabits from '../hooks/useHabits.js'
import { getDateKey, getStartOfWeek } from '../utils/date.js'

function MyHabits() {
  const [habits, setHabits] = useHabits()
  const [today] = useState(() => new Date())
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('active')
  const [isAdding, setIsAdding] = useState(false)
  const [editingHabit, setEditingHabit] = useState(null)
  const [selectedHabit, setSelectedHabit] = useState(null)
  const [deletingHabit, setDeletingHabit] = useState(null)
  const todayKey = getDateKey(today)
  const weekStartKey = getDateKey(getStartOfWeek(today))

  const visibleHabits = habits.filter((habit) => {
    const matchesSearch = habit.name
      .toLocaleLowerCase()
      .includes(search.trim().toLocaleLowerCase())
    const matchesCategory =
      categoryFilter === 'all' || habit.category === categoryFilter
    const matchesStatus = statusFilter === 'all' || habit.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  function getWeeklyCheckIns(habit) {
    return habit.logs.filter(
      (date) => date >= weekStartKey && date <= todayKey,
    ).length
  }

  function resetFilters() {
    setSearch('')
    setCategoryFilter('all')
    setStatusFilter('active')
  }

  function saveHabit(values) {
    if (hasDuplicateHabit(habits, values.name, editingHabit?.id)) return

    if (editingHabit) {
      setHabits((current) =>
        current.map((habit) =>
          habit.id === editingHabit.id ? { ...habit, ...values } : habit,
        ),
      )
      setEditingHabit(null)
    } else {
      setHabits((current) => [...current, createHabit(values)])
      setIsAdding(false)
    }
  }

  function toggleCompletion(habitId) {
    setHabits((current) =>
      current.map((habit) => {
        if (habit.id !== habitId || habit.status !== 'active') return habit

        const isCompleted = habit.logs.includes(todayKey)
        return {
          ...habit,
          logs: isCompleted
            ? habit.logs.filter((date) => date !== todayKey)
            : [...habit.logs, todayKey],
        }
      }),
    )
  }

  function confirmDelete() {
    setHabits((current) =>
      current.filter((habit) => habit.id !== deletingHabit.id),
    )
    setDeletingHabit(null)
  }

  function openEdit(habit) {
    setSelectedHabit(null)
    setEditingHabit(habit)
  }

  const activeHabitCount = habits.filter(
    (habit) => habit.status === 'active',
  ).length

  return (
    <section className="hf-page hf-my-habits-page">
      <div className="hf-my-habits-header">
        <div>
          <p className="hf-page-eyebrow">YOUR ROUTINE</p>
          <h1 className="hf-page-title">My Habits</h1>
          <p className="hf-page-description">
            Manage and track your daily habits
          </p>
          <p className="hf-habit-count">
            {habits.length} {habits.length === 1 ? 'habit' : 'habits'}
            <span aria-hidden="true"> · </span>
            {activeHabitCount} active
          </p>
        </div>
        <Button icon={Plus} onClick={() => setIsAdding(true)}>
          Add Habit
        </Button>
      </div>

      <div aria-label="Search and filter habits" className="hf-habit-filters">
        <Input
          aria-label="Search habits by name"
          className="hf-habit-search"
          icon={Search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search habits"
          type="search"
          value={search}
        />
        <label className="hf-filter-select">
          <span className="sr-only">Filter by category</span>
          <select
            aria-label="Filter by category"
            className="hf-select"
            onChange={(event) => setCategoryFilter(event.target.value)}
            value={categoryFilter}
          >
            <option value="all">All categories</option>
            {HABIT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="hf-filter-select">
          <span className="sr-only">Filter by status</span>
          <select
            aria-label="Filter by status"
            className="hf-select"
            onChange={(event) => setStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
            <option value="all">All statuses</option>
          </select>
        </label>
        <Button
          className="hf-reset-filters"
          icon={RotateCcw}
          onClick={resetFilters}
          variant="surface"
        >
          Reset
        </Button>
      </div>

      {visibleHabits.length > 0 ? (
        <div className="hf-managed-habits-grid">
          {visibleHabits.map((habit) => (
            <HabitCard
              habit={habit}
              key={habit.id}
              onDelete={() => setDeletingHabit(habit)}
              onEdit={() => setEditingHabit(habit)}
              onMarkDone={() => toggleCompletion(habit.id)}
              onView={() => setSelectedHabit(habit)}
              todayKey={todayKey}
              weeklyCheckIns={getWeeklyCheckIns(habit)}
            />
          ))}
        </div>
      ) : (
        <div className="hf-habit-empty-state">
          <h2>No habits found</h2>
          <p>Try changing your search or filters, or add a new habit.</p>
          <div>
            <Button onClick={resetFilters} variant="surface">
              Reset filters
            </Button>
            <Button icon={Plus} onClick={() => setIsAdding(true)}>
              Add Habit
            </Button>
          </div>
        </div>
      )}

      {(isAdding || editingHabit) && (
        <HabitForm
          existingHabits={habits}
          initialHabit={editingHabit}
          key={editingHabit?.id ?? 'new'}
          onClose={() => {
            setIsAdding(false)
            setEditingHabit(null)
          }}
          onSubmit={saveHabit}
        />
      )}

      {selectedHabit && (
        <HabitDetailsModal
          habit={selectedHabit}
          onClose={() => setSelectedHabit(null)}
          onEdit={() => openEdit(selectedHabit)}
          weeklyCheckIns={getWeeklyCheckIns(selectedHabit)}
        />
      )}

      {deletingHabit && (
        <DeleteHabitModal
          habit={deletingHabit}
          onCancel={() => setDeletingHabit(null)}
          onConfirm={confirmDelete}
        />
      )}
    </section>
  )
}

export default MyHabits
