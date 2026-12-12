import assert from 'node:assert/strict'
import test from 'node:test'
import { isHabitList, normalizeHabit } from './habits.js'

const validHabit = {
  id: 'test-habit',
  name: 'Test habit',
  category: 'Wellness',
  frequencyPerWeek: 3,
  status: 'active',
  logs: ['2026-12-12'],
}

test('rejects impossible dates in stored habit logs', () => {
  assert.equal(
    isHabitList([{ ...validHabit, logs: ['2026-02-30'] }]),
    false,
  )
})

test('normalizes duplicate check-in dates', () => {
  const habit = normalizeHabit({
    ...validHabit,
    logs: ['2026-12-12', '2026-12-12'],
  })

  assert.deepEqual(habit.logs, ['2026-12-12'])
})
