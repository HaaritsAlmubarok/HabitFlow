import { useEffect, useState } from 'react'
import { DEFAULT_WEEKLY_GOAL } from '../data/weeklyGoals.js'

const WEEKLY_GOAL_STORAGE_KEY = 'habitflow.weeklyGoal.v1'

function readWeeklyGoal() {
  let savedGoal

  try {
    savedGoal = window.localStorage.getItem(WEEKLY_GOAL_STORAGE_KEY)
  } catch (error) {
    console.error('Unable to read HabitFlow weekly goal from localStorage.', error)
    return DEFAULT_WEEKLY_GOAL
  }

  if (savedGoal === null) return DEFAULT_WEEKLY_GOAL

  const parsedGoal = Number(savedGoal)
  if (Number.isFinite(parsedGoal) && parsedGoal > 0) return parsedGoal

  console.error('Saved HabitFlow weekly goal must be a positive number.')
  return DEFAULT_WEEKLY_GOAL
}

function useWeeklyGoal() {
  const [weeklyGoal, setWeeklyGoal] = useState(readWeeklyGoal)

  useEffect(() => {
    try {
      window.localStorage.setItem(WEEKLY_GOAL_STORAGE_KEY, String(weeklyGoal))
    } catch (error) {
      console.error('Unable to save HabitFlow weekly goal to localStorage.', error)
    }
  }, [weeklyGoal])

  return [weeklyGoal, setWeeklyGoal]
}

export default useWeeklyGoal
