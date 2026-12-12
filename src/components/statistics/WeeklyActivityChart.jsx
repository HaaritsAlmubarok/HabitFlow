import { Line } from 'react-chartjs-2'
import Card from '../Card.jsx'
import './chartSetup.js'

function WeeklyActivityChart({ activity, period, hasActivity }) {
  const isWeekly = period === 'weekly'
  const data = {
    labels: activity.map(({ label }) => label),
    datasets: [
      {
        data: activity.map(({ count }) => count),
        borderColor: '#7699c0',
        backgroundColor: 'rgba(144, 178, 210, 0.23)',
        pointBackgroundColor: '#94bea4',
        pointBorderColor: '#f8fbfd',
        pointBorderWidth: 2,
        pointHoverRadius: 6,
        pointRadius: 4,
        borderWidth: 2.5,
        fill: true,
        tension: 0.36,
      },
    ],
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { intersect: false, mode: 'index' },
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
              context.parsed.y === 1 ? 'check-in' : 'check-ins'
            }`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#8797a2', font: { size: 9 }, maxRotation: 0 },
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
    <Card className="hf-statistics-card hf-weekly-statistics-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">
            {isWeekly ? 'MONDAY – SUNDAY' : `WEEKDAY TOTALS · ${period.toUpperCase()}`}
          </p>
          <h2 className="hf-section-title">
            {isWeekly ? 'Weekly Activity' : 'Activity by Weekday'}
          </h2>
        </div>
      </div>
      {hasActivity ? (
        <div aria-label="Weekly activity chart" className="hf-stat-chart">
          <Line data={data} options={options} />
        </div>
      ) : (
        <div className="hf-stat-chart-empty">
          <p>No check-ins recorded in this period yet.</p>
          <span>Complete an active habit to see your weekday activity.</span>
        </div>
      )}
    </Card>
  )
}

export default WeeklyActivityChart
