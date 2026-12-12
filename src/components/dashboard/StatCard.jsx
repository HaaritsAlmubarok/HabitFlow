import Card from '../Card.jsx'

function StatCard({ color, description, icon: Icon, label, value }) {
  return (
    <Card className={`hf-dashboard-card hf-stat-card hf-stat-${color}`}>
      <div className="hf-stat-top">
        <span className="hf-stat-icon">
          <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
        </span>
        <span className="hf-stat-label">{label}</span>
      </div>
      <p className="hf-stat-value">{value}</p>
      <p className="hf-stat-description">{description}</p>
    </Card>
  )
}

export default StatCard
