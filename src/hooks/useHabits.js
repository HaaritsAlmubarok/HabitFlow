import { useEffect, useState } from 'react'
import {
  createInitialHabits,
  isHabitList,
  migrateLegacyHabit,
  normalizeHabit,
} from '../data/habits.js'

const STORAGE_KEY = 'habitflow.dashboard.habits.v1'
const STORAGE_VERSION_KEY = 'habitflow.dashboard.habits.version'
const STORAGE_VERSION = '3'

function readHabits() {
  let storedValue
  let storedVersion

  try {
    storedValue = window.localStorage.getItem(STORAGE_KEY)
    storedVersion = window.localStorage.getItem(STORAGE_VERSION_KEY)
  } catch (error) {
    console.error('Unable to read HabitFlow habits from localStorage.', error)
    return createInitialHabits()
  }

  if (storedValue === null) return createInitialHabits()

  let parsedValue
  try {
    parsedValue = JSON.parse(storedValue)
  } catch (error) {
    console.error('Saved HabitFlow habits are not valid JSON.', error)
    return createInitialHabits()
  }

  if (!isHabitList(parsedValue)) {
    console.error('Saved HabitFlow habits do not match the expected data shape.')
    return createInitialHabits()
  }

  const normalize = storedVersion === STORAGE_VERSION
    ? normalizeHabit
    : migrateLegacyHabit
  return parsedValue.map(normalize)
}

function useHabits() {
  const [habits, setHabits] = useState(readHabits)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
      window.localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION)
    } catch (error) {
      console.error('Unable to save HabitFlow habits to localStorage.', error)
    }
  }, [habits])

  return [habits, setHabits]
}

export default useHabits
