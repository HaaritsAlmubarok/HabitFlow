import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import About from './pages/About.jsx'
import Dashboard from './pages/Dashboard.jsx'
import DailyTracker from './pages/DailyTracker.jsx'
import HabitDetail from './pages/HabitDetail.jsx'
import MyHabits from './pages/MyHabits.jsx'
import NotFound from './pages/NotFound.jsx'
import WeeklyGoals from './pages/WeeklyGoals.jsx'

const Statistics = lazy(() => import('./pages/Statistics.jsx'))

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="explore" element={<MyHabits />} />
        <Route path="explore/:id" element={<HabitDetail />} />
        <Route path="habits" element={<MyHabits />} />
        <Route path="manage" element={<MyHabits />} />
        <Route path="daily-tracker" element={<DailyTracker />} />
        <Route path="weekly-goals" element={<WeeklyGoals />} />
        <Route
          path="statistics"
          element={
            <Suspense
              fallback={
                <div className="hf-statistics-loading" role="status">
                  Loading statistics...
                </div>
              }
            >
              <Statistics />
            </Suspense>
          }
        />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
