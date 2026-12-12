import { Check, CircleDashed, ListChecks, TrendingUp } from 'lucide-react'
import Card from '../Card.jsx'

const summaryItems = [
  { key: 'total', label: 'Active habits', icon: ListChecks, tone: 'blue' },
  { key: 'completed', label: 'Completed', icon: Check, tone: 'green' },
  { key: 'pending', label: 'Pending', icon: CircleDashed, tone: 'amber' },
  { key: 'percentage', label: 'Completion', icon: TrendingUp, tone: 'violet' },
]

function DailySummary({ total, completed, pending, percentage }) {
  const values = { total, completed, pending, percentage: `${percentage}%` }

  return (
    <section aria-label="Daily summary" className="hf-daily-summary">
      {summaryItems.map(({ key, label, icon: Icon, tone }) => (
        <Card className={`hf-daily-summary-card hf-stat-${tone}`} key={key}>
          <div className="hf-daily-summary-top">
            <span className="hf-stat-icon">
              <Icon aria-hidden="true" size={17} strokeWidth={1.9} />
            </span>
            <span className="hf-daily-summary-label">{label}</span>
          </div>
          <p className="hf-daily-summary-value">{values[key]}</p>
        </Card>
      ))}
    </section>
  )
}

export default DailySummary
