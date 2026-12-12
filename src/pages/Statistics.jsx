import { useMemo, useState } from 'react'
import { Activity, Flame, TrendingUp, Trophy } from 'lucide-react'
import AnalyticsStatCard from '../components/statistics/AnalyticsStatCard.jsx'
import CategoryChart from '../components/statistics/CategoryChart.jsx'
import HabitPerformanceList from '../components/statistics/HabitPerformanceList.jsx'
import MonthlyActivityChart from '../components/statistics/MonthlyActivityChart.jsx'
import WeeklyActivityChart from '../components/statistics/WeeklyActivityChart.jsx'
import useHabits from '../hooks/useHabits.js'
import { calculateStatistics } from '../data/statistics.js'

const periods = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
]

function formatPeriodRange(startDate, endDate) {
  const options = { month: 'short', day: 'numeric', year: 'numeric' }
  const formatDate = (date) => date.toLocaleDateString('en-US', options)
  return `${formatDate(startDate)} – ${formatDate(endDate)}`
}

function Statistics() {
  const [habits] = useHabits()
  const [today] = useState(() => new Date())
  const [period, setPeriod] = useState('weekly')
  const statistics = useMemo(
    () => calculateStatistics(habits, today, period),
    [habits, today, period],
  )
  const hasActivity = statistics.totalCompleted > 0
  const bestHabit = statistics.bestHabit
  const cards = [
    {
      label: 'Total Completed Activities',
      value: String(statistics.totalCompleted),
      description: 'Active habit check-ins in this period',
      icon: Activity,
      color: 'blue',
    },
    {
      label: 'Average Daily Completion',
      value: Number(statistics.averageDailyCompletion.toFixed(2)).toLocaleString(
        'en-US',
      ),
      description: 'Activities per elapsed day',
      icon: TrendingUp,
      color: 'green',
    },
    {
      label: 'Best Performing Habit',
      value: bestHabit?.name ?? '—',
      description: bestHabit
        ? `${bestHabit.category} · ${bestHabit.percentage}% of period target`
        : 'No completed activity in this period',
      icon: Trophy,
      color: 'purple',
    },
    {
      label: 'Current Streak',
      value: String(statistics.currentStreak),
      description: statistics.currentStreak === 1 ? 'day in a row' : 'days in a row',
      icon: Flame,
      color: 'orange',
    },
  ]

  return (
    <div className="hf-page hf-statistics-page">
      <header className="hf-statistics-header">
        <div>
          <p className="hf-page-eyebrow">YOUR HABIT INSIGHTS</p>
          <h1 className="hf-page-title">Statistics</h1>
          <p className="hf-page-description">
            Analyze your habit progress and achievements.
          </p>
        </div>
        <div className="hf-statistics-period">
          <span className="hf-statistics-period-label">VIEW PERIOD</span>
          <div
            aria-label="Statistics period"
            className="hf-period-switcher"
            role="group"
          >
            {periods.map((option) => (
              <button
                aria-pressed={period === option.value}
                className={`hf-period-option${period === option.value ? ' is-active' : ''}`}
                key={option.value}
                onClick={() => setPeriod(option.value)}
                type="button"
              >
                {option.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="hf-statistics-range">
            {formatPeriodRange(statistics.startDate, statistics.endDate)}
          </p>
        </div>
      </header>

      <section aria-label="Statistics overview" className="hf-analytics-stats">
        {cards.map((card) => (
          <AnalyticsStatCard key={card.label} {...card} />
        ))}
      </section>

      {!hasActivity && (
        <div className="hf-statistics-empty-banner" role="status">
          <Activity aria-hidden="true" size={18} />
          <div>
            <strong>No activity in this period yet.</strong>
            <span>
              Check in to an active habit to see your progress and trends here.
            </span>
          </div>
        </div>
      )}

      <section aria-label="Activity charts" className="hf-statistics-charts">
        <WeeklyActivityChart
          activity={statistics.weeklyActivity}
          hasActivity={hasActivity}
          period={period}
        />
        <MonthlyActivityChart
          activity={statistics.periodActivity}
          hasActivity={hasActivity}
          period={period}
        />
      </section>

      <section
        aria-label="Habit and category performance"
        className="hf-statistics-details"
      >
        <HabitPerformanceList
          habits={statistics.habitPerformance}
          hasActivity={hasActivity}
        />
        <CategoryChart
          categories={statistics.categoryBreakdown}
          hasActivity={hasActivity}
        />
      </section>
    </div>
  )
}

export default Statistics
