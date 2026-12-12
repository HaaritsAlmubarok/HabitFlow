import { getDateKey, shiftDate } from '../utils/date.js'

const today = new Date()
const dateFromDaysAgo = (daysAgo) => getDateKey(shiftDate(today, -daysAgo))

export const HABIT_CATEGORIES = [
  'Wellness',
  'Fitness',
  'Learning',
  'Mindfulness',
  'Productivity',
]

function isValidDateKey(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(0)
  date.setHours(12, 0, 0, 0)
  date.setFullYear(year, month - 1, day)

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}

export const INITIAL_HABITS = [
  {
    id: 'water',
    name: 'Drink a glass of water',
    description: 'Stay hydrated throughout the day.',
    category: 'Wellness',
    frequencyPerWeek: 7,
    status: 'active',
    logs: [0, 1, 3, 5].map(dateFromDaysAgo),
  },
  {
    id: 'reading',
    name: 'Read for 15 minutes',
    description: 'Make a little time for reading every day.',
    category: 'Learning',
    frequencyPerWeek: 5,
    status: 'active',
    logs: [1, 3, 6].map(dateFromDaysAgo),
  },
  {
    id: 'morning-walk',
    name: 'Take a morning walk',
    description: 'Get outside and start the day with movement.',
    category: 'Fitness',
    frequencyPerWeek: 4,
    status: 'active',
    logs: [0, 2, 4, 5].map(dateFromDaysAgo),
  },
  {
    id: 'journal',
    name: 'Write a short journal',
    description: 'Reflect on a few moments from your day.',
    category: 'Mindfulness',
    frequencyPerWeek: 5,
    status: 'active',
    logs: [1, 4].map(dateFromDaysAgo),
  },
  {
    id: 'two-liters-water',
    name: 'Drink 2L water',
    description: 'Build a steady hydration routine.',
    category: 'Wellness',
    frequencyPerWeek: 7,
    status: 'active',
    logs: [],
  },
]

export function createInitialHabits() {
  return INITIAL_HABITS.map((habit) => ({
    ...habit,
    logs: [...habit.logs],
  }))
}

export function normalizeHabit(habit) {
  const defaultHabit = INITIAL_HABITS.find(
    (initialHabit) => initialHabit.id === habit.id,
  )
  const { completedOn, ...habitFields } = habit
  const logs = habit.logs ?? completedOn ?? []

  return {
    ...habitFields,
    description: habit.description ?? defaultHabit?.description ?? '',
    frequencyPerWeek:
      Number.isInteger(habit.frequencyPerWeek) &&
      habit.frequencyPerWeek >= 1 &&
      habit.frequencyPerWeek <= 7
        ? habit.frequencyPerWeek
        : defaultHabit?.frequencyPerWeek ?? 3,
    status: habit.status === 'archived' ? 'archived' : 'active',
    logs: [...new Set(logs)],
  }
}

export function migrateLegacyHabit(habit) {
  const defaultHabit = INITIAL_HABITS.find(
    (initialHabit) => initialHabit.id === habit.id,
  )

  return normalizeHabit({
    ...habit,
    description:
      habit.description || defaultHabit?.description || '',
    frequencyPerWeek:
      habit.frequencyPerWeek === 3 && defaultHabit
        ? defaultHabit.frequencyPerWeek
        : habit.frequencyPerWeek,
  })
}

export function isHabitList(value) {
  if (!Array.isArray(value)) return false

  const ids = new Set()
  return value.every((habit) => {
    if (
      !habit ||
      typeof habit !== 'object' ||
      typeof habit.id !== 'string' ||
      typeof habit.name !== 'string' ||
      !habit.name.trim() ||
      !HABIT_CATEGORIES.includes(habit.category) ||
      !Array.isArray(habit.logs ?? habit.completedOn) ||
      !(habit.logs ?? habit.completedOn).every(isValidDateKey) ||
      (habit.description !== undefined && typeof habit.description !== 'string') ||
      (habit.frequencyPerWeek !== undefined &&
        (!Number.isInteger(habit.frequencyPerWeek) ||
          habit.frequencyPerWeek < 1 ||
          habit.frequencyPerWeek > 7)) ||
      (habit.status !== undefined &&
        !['active', 'archived'].includes(habit.status)) ||
      ids.has(habit.id)
    ) {
      return false
    }

    ids.add(habit.id)
    return true
  })
}

export function createHabit({
  name,
  description = '',
  category,
  frequencyPerWeek = 3,
  status = 'active',
}) {
  return {
    id: crypto.randomUUID(),
    name: name.trim(),
    description: description.trim(),
    category,
    frequencyPerWeek,
    status,
    logs: [],
  }
}

export function hasDuplicateHabit(habits, name, excludedId) {
  const normalizedName = name.trim().toLocaleLowerCase()
  return habits.some(
    (habit) =>
      habit.id !== excludedId &&
      habit.name.trim().toLocaleLowerCase() === normalizedName,
  )
}
