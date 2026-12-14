import { lazy, Suspense, useState } from 'react'
import {
  CalendarDays,
  CircleCheck,
  Clock3,
  ListChecks,
  Plus,
  TrendingUp,
} from 'lucide-react'
import DailyInspiration from '../components/dashboard/DailyInspiration.jsx'
import HabitList from '../components/dashboard/HabitList.jsx'
import QuickAddHabitModal from '../components/dashboard/QuickAddHabitModal.jsx'
import LoadingAnimation from '../components/LoadingAnimation.jsx'
import StatCard from '../components/dashboard/StatCard.jsx'
import WeeklyProgress from '../components/dashboard/WeeklyProgress.jsx'
import { createHabit, hasDuplicateHabit } from '../data/habits.js'
import useHabits from '../hooks/useHabits.js'
import useWeeklyGoal from '../hooks/useWeeklyGoal.js'
import { calculateWeeklyActivity } from '../data/weeklyGoals.js'
import { getDateKey, shiftDate } from '../utils/date.js'

const ActivityChart = lazy(
  () => import('../components/dashboard/ActivityChart.jsx'),
)

function Dashboard() {
  const [habits, setHabits] = useHabits()
  const [weeklyGoal] = useWeeklyGoal()
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false)
  const [today] = useState(() => new Date())
  const todayKey = getDateKey(today)
  const activeHabits = habits.filter((habit) => habit.status === 'active')
  const activeCompletedToday = activeHabits.filter((habit) =>
    habit.logs.includes(todayKey),
  ).length
  const activePendingToday = activeHabits.length - activeCompletedToday

  const weeklyCompleted = calculateWeeklyActivity(
    activeHabits,
    today,
    today,
  ).total
  const weeklyPercentage = Math.min(
    100,
    Math.round((weeklyCompleted / weeklyGoal) * 100),
  )

  const activityDays = Array.from({ length: 7 }, (_, index) =>
    shiftDate(today, index - 6),
  )

  const stats = [
    {
      label: 'Total Habits',
      value: activeHabits.length,
      description: 'In your routine',
      icon: ListChecks,
      color: 'blue',
    },
    {
      label: 'Completed Today',
      value: activeCompletedToday,
      description: 'Great work today',
      icon: CircleCheck,
      color: 'green',
    },
    {
      label: 'Pending Today',
      value: activePendingToday,
      description: 'Still on your list',
      icon: Clock3,
      color: 'amber',
    },
    {
      label: 'Weekly Progress',
      value: `${weeklyPercentage}%`,
      description: `${weeklyCompleted} of ${weeklyGoal} activities`,
      icon: TrendingUp,
      color: 'violet',
    },
  ]

  function toggleHabitCompletion(habitId) {
    setHabits((currentHabits) =>
      currentHabits.map((habit) => {
        if (habit.id !== habitId) return habit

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

  function addHabit({ name, category }) {
    if (hasDuplicateHabit(habits, name)) return false

    setHabits((currentHabits) => [
      ...currentHabits,
      createHabit({
        name,
        category,
        frequencyPerWeek: 3,
      }),
    ])
    setIsQuickAddOpen(false)
    return true
  }

  const greeting =
    today.getHours() < 12
      ? 'Good morning'
      : today.getHours() < 18
        ? 'Good afternoon'
        : 'Good evening'

  return (
    <section className="hf-page hf-dashboard">
      <div className="hf-dashboard-welcome hf-card">
        <div className="hf-dashboard-welcome-copy">
          <p className="hf-page-eyebrow">YOUR JOURNEY, ONE DAY AT A TIME</p>
          <h1 className="hf-dashboard-title">{greeting}!</h1>
          <p className="hf-dashboard-date">
            <CalendarDays aria-hidden="true" size={16} />
            {today.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
          <p className="hf-dashboard-message">
            Small steps are still progress. Show up for yourself today.
          </p>
        </div>
        <button
          className="hf-button hf-button-primary hf-add-habit-button"
          onClick={() => setIsQuickAddOpen(true)}
          type="button"
        >
          <Plus aria-hidden="true" size={17} />
          Add a habit
        </button>
      </div>

      <div aria-label="Habit statistics" className="hf-stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="hf-dashboard-grid">
        <HabitList
          habits={activeHabits}
          onAddHabit={() => setIsQuickAddOpen(true)}
          onToggleCompletion={toggleHabitCompletion}
          todayKey={todayKey}
        />
        <div className="hf-dashboard-side">
          <WeeklyProgress
            completed={weeklyCompleted}
            percentage={weeklyPercentage}
            target={weeklyGoal}
          />
          <Suspense
            fallback={
              <div className="hf-card hf-dashboard-card hf-activity-card">
                <div className="hf-section-heading">
                  <div>
                    <p className="hf-card-eyebrow">LAST SEVEN DAYS</p>
                    <h2 className="hf-section-title">Habit Activity</h2>
                  </div>
                </div>
                <div className="hf-chart-container">
                  <LoadingAnimation compact label="Loading activity..." />
                </div>
              </div>
            }
          >
            <ActivityChart activityDays={activityDays} habits={activeHabits} />
          </Suspense>
          <DailyInspiration />
        </div>
      </div>

      {isQuickAddOpen && (
        <QuickAddHabitModal
          existingHabits={habits}
          onAdd={addHabit}
          onClose={() => setIsQuickAddOpen(false)}
        />
      )}
    </section>
  )
}

export default Dashboard
