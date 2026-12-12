import { Doughnut } from 'react-chartjs-2'
import Card from '../Card.jsx'
import './chartSetup.js'

function CategoryChart({ categories, hasActivity }) {
  const activeCategories = categories.filter(({ count }) => count > 0)
  const data = {
    labels: activeCategories.map(({ category }) => category),
    datasets: [
      {
        data: activeCategories.map(({ count }) => count),
        backgroundColor: activeCategories.map(({ color }) => color),
        borderColor: 'rgba(248, 251, 253, 0.9)',
        borderWidth: 3,
        hoverOffset: 5,
      },
    ],
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '67%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#758794',
          padding: 15,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 10 },
        },
      },
      tooltip: {
        backgroundColor: '#344b60',
        padding: 10,
        callbacks: {
          label: (context) =>
            `${context.label}: ${context.parsed} ${
              context.parsed === 1 ? 'activity' : 'activities'
            }`,
        },
      },
    },
  }

  return (
    <Card className="hf-statistics-card hf-category-statistics-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">WHERE YOUR TIME GOES</p>
          <h2 className="hf-section-title">Category Breakdown</h2>
        </div>
      </div>
      {hasActivity ? (
        <div aria-label="Activity by category" className="hf-category-chart">
          <Doughnut data={data} options={options} />
        </div>
      ) : (
        <div className="hf-stat-chart-empty hf-category-chart-empty">
          <p>No category activity to show yet.</p>
          <span>Check-ins will be grouped by habit category here.</span>
        </div>
      )}
    </Card>
  )
}

export default CategoryChart
