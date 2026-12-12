import { Bar } from 'react-chartjs-2'
import Card from '../Card.jsx'
import './chartSetup.js'

const chartHeadings = {
  weekly: {
    eyebrow: 'MONDAY – SUNDAY',
    title: 'Daily Activity',
  },
  monthly: {
    eyebrow: 'WEEKLY TOTALS',
    title: 'Monthly Activity',
  },
  yearly: {
    eyebrow: 'MONTHLY TOTALS',
    title: 'Yearly Activity',
  },
}

function MonthlyActivityChart({ activity, period, hasActivity }) {
  const heading = chartHeadings[period]
  const data = {
    labels: activity.map(({ label }) => label),
    datasets: [
      {
        data: activity.map(({ count }) => count),
        backgroundColor: activity.map((_, index) =>
          index % 2 === 0 ? 'rgba(141, 174, 207, 0.78)' : 'rgba(144, 190, 166, 0.78)',
        ),
        borderColor: activity.map((_, index) =>
          index % 2 === 0 ? '#85a7cb' : '#8db69f',
        ),
        borderWidth: 1,
        borderRadius: 8,
        borderSkipped: false,
        maxBarThickness: 26,
      },
    ],
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#344b60',
        padding: 10,
        displayColors: false,
        callbacks: {
          title: (items) => activity[items[0]?.dataIndex]?.tooltipLabel ?? '',
          label: (context) =>
            `${context.parsed.y} ${
              context.parsed.y === 1 ? 'activity' : 'activities'
            }`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: '#8797a2',
          font: { size: 9 },
          maxRotation: 0,
          autoSkip: period !== 'yearly',
        },
      },
      y: {
        beginAtZero: true,
        suggestedMax: Math.max(...activity.map(({ count }) => count), 3),
        grid: { color: 'rgba(139, 158, 173, 0.14)' },
        border: { display: false, dash: [4, 4] },
        ticks: {
          color: '#8797a2',
          precision: 0,
          stepSize: 1,
          padding: 8,
        },
      },
    },
  }

  return (
    <Card className="hf-statistics-card hf-monthly-statistics-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">{heading.eyebrow}</p>
          <h2 className="hf-section-title">{heading.title}</h2>
        </div>
      </div>
      {hasActivity ? (
        <div aria-label={`${heading.title} chart`} className="hf-stat-chart">
          <Bar data={data} options={options} />
        </div>
      ) : (
        <div className="hf-stat-chart-empty">
          <p>No activity to compare in this period.</p>
          <span>Your weekly and monthly trends will appear here.</span>
        </div>
      )}
    </Card>
  )
}

export default MonthlyActivityChart
