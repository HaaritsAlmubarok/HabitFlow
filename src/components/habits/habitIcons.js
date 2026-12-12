import { createElement } from 'react'
import {
  Activity,
  BookOpen,
  Brain,
  ClipboardList,
  CircleCheck,
  Droplets,
} from 'lucide-react'

const categoryIcons = {
  Wellness: Droplets,
  Fitness: Activity,
  Learning: BookOpen,
  Mindfulness: Brain,
  Productivity: ClipboardList,
}

export function getHabitCategoryIcon(category, props) {
  return createElement(categoryIcons[category] ?? CircleCheck, props)
}
