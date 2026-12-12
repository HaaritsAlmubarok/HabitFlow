import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import DailyHabitItem from '../components/daily/DailyHabitItem.jsx'
import DailyProgressCard from '../components/daily/DailyProgressCard.jsx'
import DailySummary from '../components/daily/DailySummary.jsx'
import WeeklyActivityPreview from '../components/daily/WeeklyActivityPreview.jsx'
import useHabits from '../hooks/useHabits.js'
import { getDateKey, getStartOfWeek, shiftDate } from '../utils/date.js'

function DailyTracker() {
  const [habits, setHabits] = useHabits()
  const [today] = useState(() => new Date())
  const [selectedDate, setSelectedDate] = useState(() => new Date())
  const todayKey = getDateKey(today)
  const selectedDateKey = getDateKey(selectedDate)
  const isToday = selectedDateKey === todayKey
  const isFutureDate = selectedDateKey > todayKey

  const activeHabits = useMemo(
    () => habits.filter((habit) => habit.status === 'active'),
    [habits],
  )

  const completedHabits = useMemo(
    () => activeHabits.filter((habit) => habit.logs.includes(selectedDateKey)),
    [activeHabits, selectedDateKey],
  )
  const pendingCount = activeHabits.length - completedHabits.length
  const completionPercentage = activeHabits.length
    ? Math.round((completedHabits.length / activeHabits.length) * 100)
    : 0

  const weekDays = useMemo(() => {
    const monday = getStartOfWeek(selectedDate)
    return Array.from({ length: 7 }, (_, index) => shiftDate(monday, index))
  }, [selectedDate])

  const weeklyActivity = useMemo(
    () =>
      weekDays.map((date) => {
        const dateKey = getDateKey(date)
        const count = activeHabits.reduce(
          (total, habit) => total + Number(habit.logs.includes(dateKey)),
          0,
        )
        return { date, count }
      }),
    [activeHabits, weekDays],
  )
  const totalWeeklyCheckIns = weeklyActivity.reduce(
    (total, day) => total + day.count,
    0,
  )

  function toggleCheckIn(habitId) {
    if (isFutureDate) return

    setHabits((currentHabits) =>
      currentHabits.map((habit) => {
        if (habit.id !== habitId || habit.status !== 'active') return habit
        const isCompleted = habit.logs.includes(selectedDateKey)

        return {
          ...habit,
          logs: isCompleted
            ? habit.logs.filter((date) => date !== selectedDateKey)
            : [...habit.logs, selectedDateKey],
        }
      }),
    )
  }

  function goToNextDay() {
    setSelectedDate((currentDate) => {
      const nextDate = shiftDate(currentDate, 1)
      return getDateKey(nextDate) <= todayKey ? nextDate : currentDate
    })
  }

  return (
    <div className="hf-page hf-daily-page">
      <header className="hf-daily-page-header">
        <div>
          <p className="hf-page-eyebrow">YOUR DAILY ROUTINE</p>
          <h1 className="hf-page-title">Daily Tracker</h1>
          <p className="hf-page-description">
            Track your daily habits and build consistency.
          </p>
        </div>
        <p className="hf-daily-today-label">
          <CalendarDays aria-hidden="true" size={16} />
          Today ·{' '}
          {today.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>
      </header>

      <Card className="hf-daily-date-card">
        <Button
          aria-label="Previous day"
          className="hf-daily-date-arrow"
          icon={ChevronLeft}
          onClick={() => setSelectedDate((date) => shiftDate(date, -1))}
          variant="surface"
        />
        <div aria-live="polite" className="hf-daily-selected-date">
          <span>{isToday ? 'TODAY' : 'SELECTED DAY'}</span>
          <strong>
            {selectedDate.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </strong>
        </div>
        <Button
          aria-label="Next day"
          className="hf-daily-date-arrow"
          disabled={isToday}
          icon={ChevronRight}
          onClick={goToNextDay}
          variant="surface"
        />
        <Button
          className="hf-daily-today-button"
          disabled={isToday}
          onClick={() => setSelectedDate(new Date())}
          variant="surface"
        >
          Today
        </Button>
      </Card>

      <DailySummary
        completed={completedHabits.length}
        pending={pendingCount}
        percentage={completionPercentage}
        total={activeHabits.length}
      />

      <div className="hf-daily-content-grid">
        <Card className="hf-daily-checklist-card">
          <div className="hf-section-heading">
            <div>
              <p className="hf-card-eyebrow">ONE STEP AT A TIME</p>
              <h2 className="hf-section-title">Daily checklist</h2>
            </div>
            <span className="hf-daily-checklist-count">
              {completedHabits.length} / {activeHabits.length}
            </span>
          </div>

          {activeHabits.length > 0 ? (
            <ul className="hf-daily-habit-list">
              {activeHabits.map((habit) => (
                <DailyHabitItem
                  completed={habit.logs.includes(selectedDateKey)}
                  disabled={isFutureDate}
                  habit={habit}
                  key={habit.id}
                  onToggle={() => toggleCheckIn(habit.id)}
                />
              ))}
            </ul>
          ) : (
            <div className="hf-daily-empty">
              <p>No active habits yet. Add one to start tracking your routine.</p>
              <Link className="hf-button hf-button-primary" to="/explore">
                <Plus aria-hidden="true" size={17} />
                Add a habit
              </Link>
            </div>
          )}
        </Card>

        <div className="hf-daily-side">
          <DailyProgressCard
            completed={completedHabits.length}
            percentage={completionPercentage}
            total={activeHabits.length}
          />
          <WeeklyActivityPreview
            days={weeklyActivity}
            selectedDateKey={selectedDateKey}
            totalCheckIns={totalWeeklyCheckIns}
          />
        </div>
      </div>
    </div>
  )
}

export default DailyTracker
