import { useMemo, useState } from 'react'
import { CalendarRange } from 'lucide-react'
import DailyBreakdown from '../components/weekly-goals/DailyBreakdown.jsx'
import UpdateWeeklyGoalModal from '../components/weekly-goals/UpdateWeeklyGoalModal.jsx'
import WeeklyActivityChart from '../components/weekly-goals/WeeklyActivityChart.jsx'
import WeeklyGoalOverview from '../components/weekly-goals/WeeklyGoalOverview.jsx'
import useHabits from '../hooks/useHabits.js'
import useWeeklyGoal from '../hooks/useWeeklyGoal.js'
import { calculateWeeklyActivity } from '../data/weeklyGoals.js'
import { getDateKey } from '../utils/date.js'

function formatWeekRange(startDate, endDate) {
  const options = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }
  const formatDate = (date) => date.toLocaleDateString('en-US', options)
  return `${formatDate(startDate)} – ${formatDate(endDate)}`
}

function WeeklyGoals() {
  const [habits] = useHabits()
  const [weeklyGoal, setWeeklyGoal] = useWeeklyGoal()
  const [today] = useState(() => new Date())
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false)
  const todayKey = getDateKey(today)
  const weeklyActivity = useMemo(
    () => calculateWeeklyActivity(habits, today),
    [habits, today],
  )
  const percentage = Math.min(
    100,
    Math.round((weeklyActivity.total / weeklyGoal) * 100),
  )
  const goalAchieved = weeklyActivity.total >= weeklyGoal
  const progressAboveHalf = weeklyActivity.total / weeklyGoal > 0.5
  const remaining = Math.max(0, weeklyGoal - weeklyActivity.total)

  return (
    <div className="hf-page hf-weekly-goals-page">
      <header className="hf-weekly-goals-header">
        <div>
          <p className="hf-page-eyebrow">MAKE EACH WEEK COUNT</p>
          <h1 className="hf-page-title">Weekly Goals</h1>
          <p className="hf-page-description">
            Set your weekly target and track your progress.
          </p>
        </div>
        <p className="hf-week-range">
          <CalendarRange aria-hidden="true" size={17} />
          <span>
            <small>THIS WEEK</small>
            <strong>
              {formatWeekRange(weeklyActivity.startDate, weeklyActivity.endDate)}
            </strong>
          </span>
        </p>
      </header>

      <WeeklyGoalOverview
        achieved={goalAchieved}
        completed={weeklyActivity.total}
        onUpdateGoal={() => setIsGoalModalOpen(true)}
        percentage={percentage}
        progressAboveHalf={progressAboveHalf}
        remaining={remaining}
        target={weeklyGoal}
      />

      <div className="hf-weekly-goals-grid">
        <WeeklyActivityChart days={weeklyActivity.days} todayKey={todayKey} />
        <DailyBreakdown days={weeklyActivity.days} todayKey={todayKey} />
      </div>

      {isGoalModalOpen && (
        <UpdateWeeklyGoalModal
          currentGoal={weeklyGoal}
          onClose={() => setIsGoalModalOpen(false)}
          onSave={(goal) => {
            setWeeklyGoal(goal)
            setIsGoalModalOpen(false)
          }}
        />
      )}
    </div>
  )
}

export default WeeklyGoals
