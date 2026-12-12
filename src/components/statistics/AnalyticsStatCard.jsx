import Card from '../Card.jsx'

function AnalyticsStatCard({ color, description, icon: Icon, label, value }) {
  return (
    <Card className={`hf-analytics-stat-card hf-analytics-${color}`}>
      <div className="hf-analytics-stat-heading">
        <span className="hf-analytics-stat-icon">
          <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
        </span>
        <span className="hf-analytics-stat-label">{label}</span>
      </div>
      <p
        className={`hf-analytics-stat-value${String(value).length > 13 ? ' is-long' : ''}`}
        title={value}
      >
        {value}
      </p>
      <p className="hf-analytics-stat-description">{description}</p>
    </Card>
  )
}

export default AnalyticsStatCard
