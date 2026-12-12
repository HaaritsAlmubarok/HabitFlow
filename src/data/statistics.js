import { getDateKey, getStartOfWeek, shiftDate } from '../utils/date.js'

const WEEKDAY_LABELS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const BASE_CATEGORIES = [
  'Education',
  'Health',
  'Lifestyle',
  'Productivity',
  'Personal Growth',
]
const CATEGORY_GROUPS = {
  Education: 'Education',
  Fitness: 'Health',
  Health: 'Health',
  Learning: 'Education',
  Lifestyle: 'Lifestyle',
  Mindfulness: 'Personal Growth',
  'Personal Growth': 'Personal Growth',
  Productivity: 'Productivity',
  Wellness: 'Health',
}
const CATEGORY_COLORS = {
  Education: '#86a9d0',
  Health: '#8fbea4',
  Lifestyle: '#e5b985',
  Productivity: '#a29acb',
  'Personal Growth': '#d6a4b8',
}

function getPeriodRange(date, period) {
  const startDate = new Date(date)
  startDate.setHours(0, 0, 0, 0)

  if (period === 'weekly') {
    return {
      startDate: getStartOfWeek(startDate),
      endDate: shiftDate(getStartOfWeek(startDate), 6),
    }
  }

  if (period === 'monthly') {
    startDate.setDate(1)
    return {
      startDate,
      endDate: new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0),
    }
  }

  startDate.setMonth(0, 1)
  return {
    startDate,
    endDate: new Date(startDate.getFullYear(), 11, 31),
  }
}

function getDatesBetween(startDate, endDate) {
  const dates = []
  for (
    let date = new Date(startDate);
    getDateKey(date) <= getDateKey(endDate);
    date = shiftDate(date, 1)
  ) {
    dates.push(date)
  }
  return dates
}

function getCategoryGroup(category) {
  return CATEGORY_GROUPS[category] ?? category
}

function getCurrentStreak(activeHabits, today) {
  const activityDates = new Set(
    activeHabits.flatMap((habit) => habit.logs),
  )
  let date = new Date(today)
  date.setHours(0, 0, 0, 0)

  if (!activityDates.has(getDateKey(date))) date = shiftDate(date, -1)

  let streak = 0
  while (activityDates.has(getDateKey(date))) {
    streak += 1
    date = shiftDate(date, -1)
  }
  return streak
}

function getWeeklyBuckets(startDate, endDate, dailyCounts) {
  return getDatesBetween(startDate, endDate).map((date) => {
    const dateKey = getDateKey(date)
    const label = date.toLocaleDateString('en-US', { weekday: 'short' })
    return {
      label: `${label} ${date.getDate()}`,
      tooltipLabel: date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      count: dailyCounts.get(dateKey) ?? 0,
    }
  })
}

function getMonthlyBuckets(startDate, endDate, dailyCounts) {
  const weeks = new Map()
  getDatesBetween(startDate, endDate).forEach((date) => {
    const weekIndex = Math.floor(
      (date.getDate() + ((startDate.getDay() + 6) % 7) - 1) / 7,
    )
    const week = weeks.get(weekIndex) ?? { dates: [], count: 0 }
    week.dates.push(date)
    week.count += dailyCounts.get(getDateKey(date)) ?? 0
    weeks.set(weekIndex, week)
  })

  return [...weeks.entries()].map(([index, week]) => ({
    label: `Week ${index + 1}`,
    tooltipLabel: `${week.dates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${week.dates[week.dates.length - 1].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
    count: week.count,
  }))
}

function getYearlyBuckets(startDate, endDate, dailyCounts) {
  const months = Array.from({ length: 12 }, (_, month) => ({
    month,
    count: 0,
  }))
  getDatesBetween(startDate, endDate).forEach((date) => {
    months[date.getMonth()].count += dailyCounts.get(getDateKey(date)) ?? 0
  })

  return months.map(({ month, count }) => ({
    label: new Date(startDate.getFullYear(), month, 1).toLocaleDateString(
      'en-US',
      { month: 'short' },
    ),
    tooltipLabel: new Date(startDate.getFullYear(), month, 1).toLocaleDateString(
      'en-US',
      { month: 'long', year: 'numeric' },
    ),
    count,
  }))
}

function getWeekdayBuckets(dates, dailyCounts, period) {
  const counts = Array(7).fill(0)
  dates.forEach((date) => {
    const weekdayIndex = (date.getDay() + 6) % 7
    counts[weekdayIndex] += dailyCounts.get(getDateKey(date)) ?? 0
  })

  return WEEKDAY_LABELS.map((label, index) => ({
    label: label.slice(0, 3),
    tooltipLabel:
      period === 'weekly'
        ? label
        : `${label} total for the selected ${period} period`,
    count: counts[index],
  }))
}

export function calculateStatistics(habits, today, period = 'weekly') {
  const { startDate, endDate } = getPeriodRange(today, period)
  const activeHabits = habits.filter((habit) => habit.status === 'active')
  const elapsedDates = getDatesBetween(startDate, today)
  const elapsedDateKeys = new Set(elapsedDates.map(getDateKey))
  const dailyCounts = new Map(elapsedDates.map((date) => [getDateKey(date), 0]))

  activeHabits.forEach((habit) => {
    new Set(habit.logs).forEach((dateKey) => {
      if (dailyCounts.has(dateKey)) {
        dailyCounts.set(dateKey, dailyCounts.get(dateKey) + 1)
      }
    })
  })

  const totalCompleted = [...dailyCounts.values()].reduce(
    (total, count) => total + count,
    0,
  )
  const habitPerformance = activeHabits
    .map((habit) => {
      const completed = new Set(habit.logs).values()
      const completionCount = [...completed].filter((dateKey) =>
        elapsedDateKeys.has(dateKey),
      ).length
      const expectedForPeriod =
        habit.frequencyPerWeek * (elapsedDates.length / 7)
      const percentage = expectedForPeriod
        ? Math.round((completionCount / expectedForPeriod) * 100)
        : 0

      return {
        id: habit.id,
        name: habit.name,
        category: habit.category,
        totalCheckIns: completionCount,
        frequencyPerWeek: habit.frequencyPerWeek,
        percentage,
      }
    })
    .sort(
      (first, second) =>
        second.percentage - first.percentage ||
        second.totalCheckIns - first.totalCheckIns ||
        first.name.localeCompare(second.name),
    )

  const categoryTotals = new Map(BASE_CATEGORIES.map((category) => [category, 0]))
  activeHabits.forEach((habit) => {
    const category = getCategoryGroup(habit.category)
    const total = new Set(habit.logs).values()
    const categoryTotal = [...total].filter((dateKey) =>
      elapsedDateKeys.has(dateKey),
    ).length
    categoryTotals.set(
      category,
      (categoryTotals.get(category) ?? 0) + categoryTotal,
    )
  })

  const currentMonthStart = new Date(today.getFullYear(), today.getMonth(), 1)
  const currentYearStart = new Date(today.getFullYear(), 0, 1)
  const monthlyBuckets = getMonthlyBuckets(
    period === 'monthly' ? startDate : currentMonthStart,
    period === 'monthly' ? endDate : today,
    dailyCounts,
  )
  const yearlyBuckets = getYearlyBuckets(
    period === 'yearly' ? startDate : currentYearStart,
    period === 'yearly' ? endDate : today,
    dailyCounts,
  )
  const weeklyBuckets = getWeeklyBuckets(
    getStartOfWeek(today),
    shiftDate(getStartOfWeek(today), 6),
    dailyCounts,
  )

  return {
    period,
    startDate,
    endDate,
    totalCompleted,
    averageDailyCompletion: elapsedDates.length
      ? totalCompleted / elapsedDates.length
      : 0,
    bestHabit:
      totalCompleted > 0
        ? habitPerformance.find((habit) => habit.totalCheckIns > 0) ?? null
        : null,
    currentStreak: getCurrentStreak(activeHabits, today),
    weeklyActivity:
      period === 'weekly'
        ? weeklyBuckets
        : getWeekdayBuckets(elapsedDates, dailyCounts, period),
    periodActivity:
      period === 'weekly'
        ? weeklyBuckets
        : period === 'monthly'
          ? monthlyBuckets
          : yearlyBuckets,
    habitPerformance,
    categoryBreakdown: [...categoryTotals.entries()].map(
      ([category, count]) => ({
        category,
        count,
        color: CATEGORY_COLORS[category] ?? '#91a5b8',
      }),
    ),
  }
}
