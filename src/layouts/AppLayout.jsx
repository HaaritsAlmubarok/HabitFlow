import {
  BarChart3,
  Bell,
  CalendarDays,
  CircleHelp,
  LayoutDashboard,
  ListChecks,
  Search,
  Sprout,
  Target,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'

const navigation = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'My Habits', to: '/explore', icon: ListChecks },
  { label: 'Daily Tracker', to: '/daily-tracker', icon: CalendarDays },
  { label: 'Weekly Goals', to: '/weekly-goals', icon: Target },
  { label: 'Statistics', to: '/statistics', icon: BarChart3 },
  { label: 'About', to: '/about', icon: CircleHelp },
]

function AppLayout() {
  return (
    <div className="hf-shell">
      <aside className="hf-sidebar">
        <div className="hf-sidebar-top">
          <NavLink aria-label="HabitFlow dashboard" className="hf-brand" to="/">
            <span className="hf-brand-mark">
              <Sprout aria-hidden="true" size={21} strokeWidth={2.2} />
            </span>
            <span>
              <span className="hf-brand-name">HabitFlow</span>
              <span className="hf-brand-caption">GROW AT YOUR PACE</span>
            </span>
          </NavLink>

          <p className="hf-nav-label">WORKSPACE</p>
          <nav aria-label="Navigasi utama" className="hf-navigation">
            {navigation.map(({ icon: Icon, label, to }) => (
              <NavLink
                key={to}
                end={to === '/'}
                to={to}
                className={({ isActive }) =>
                  `hf-nav-link${isActive ? ' is-active' : ''}`
                }
              >
                <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hf-sidebar-note">
          <span className="hf-note-icon">
            <Sprout aria-hidden="true" size={18} />
          </span>
          <p className="hf-note-title">Small steps, steady change.</p>
          <p className="hf-note-copy">Your progress starts right here.</p>
        </div>
      </aside>

      <main className="hf-main">
        <header className="hf-header">
          <div className="hf-header-copy">
            <p className="hf-header-eyebrow">YOUR PERSONAL SPACE</p>
            <p className="hf-header-greeting">Welcome back</p>
          </div>
          <div className="hf-header-actions">
            <Input
              aria-label="Search HabitFlow"
              className="hf-search-input"
              icon={Search}
              placeholder="Search"
              type="search"
            />
            <Button
              aria-label="Notifications"
              className="hf-notification-button"
              icon={Bell}
              variant="surface"
            />
            <div aria-label="HabitFlow profile" className="hf-avatar">
              HF
            </div>
          </div>
        </header>
        <div className="hf-page-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AppLayout
