import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import Card from '../Card.jsx'
import { getDateKey } from '../../utils/date.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

function ActivityChart({ activityDays, habits }) {
  const activityByDate = new Map(
    activityDays.map((date) => [getDateKey(date), 0]),
  )

  habits.forEach((habit) => {
    habit.logs.forEach((date) => {
      if (activityByDate.has(date)) {
        activityByDate.set(date, activityByDate.get(date) + 1)
      }
    })
  })

  const chartData = {
    labels: activityDays.map((date) =>
      date.toLocaleDateString('en-US', { weekday: 'short' }),
    ),
    datasets: [
      {
        data: activityDays.map((date) => activityByDate.get(getDateKey(date))),
        borderColor: '#7398c1',
        backgroundColor: 'rgba(152, 184, 215, 0.26)',
        pointBackgroundColor: '#9ac8b1',
        pointBorderColor: '#f8fbfd',
        pointBorderWidth: 2,
        pointHoverRadius: 6,
        pointRadius: 4,
        borderWidth: 2.5,
        fill: true,
        tension: 0.38,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#344b60',
        padding: 10,
        displayColors: false,
        callbacks: {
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
        ticks: { color: '#8797a2', font: { size: 10 } },
      },
      y: {
        beginAtZero: true,
        suggestedMax: Math.max(...chartData.datasets[0].data, 3),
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
    <Card className="hf-dashboard-card hf-activity-card">
      <div className="hf-section-heading">
        <div>
          <p className="hf-card-eyebrow">LAST SEVEN DAYS</p>
          <h2 className="hf-section-title">Habit Activity</h2>
        </div>
      </div>
      <div className="hf-chart-container">
        <Line data={chartData} options={chartOptions} />
      </div>
    </Card>
  )
}

export default ActivityChart
