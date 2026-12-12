import { getDateKey, getStartOfWeek, shiftDate } from '../utils/date.js'

export const DEFAULT_WEEKLY_GOAL = 20

export function calculateWeeklyActivity(habits, referenceDate, throughDate) {
  const startDate = getStartOfWeek(referenceDate)
  const throughDateKey = throughDate ? getDateKey(throughDate) : null
  const activeHabitLogs = habits
    .filter((habit) => habit.status === 'active')
    .map((habit) => new Set(habit.logs))
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(startDate, index)
    const dateKey = getDateKey(date)
    const count =
      throughDateKey && dateKey > throughDateKey
        ? 0
        : activeHabitLogs.reduce(
            (total, logs) => total + Number(logs.has(dateKey)),
            0,
          )

    return { date, dateKey, count }
  })

  return {
    startDate,
    endDate: days[days.length - 1].date,
    days,
    total: days.reduce((total, day) => total + day.count, 0),
  }
}
