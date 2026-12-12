import { useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  CalendarCheck2,
  CheckCircle2,
  History,
  ListChecks,
  Sprout,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react'
import Card from '../components/Card.jsx'

const features = [
  {
    title: 'Daily Habit Tracking',
    description: 'Check in each day and build a routine one small action at a time.',
    icon: CalendarCheck2,
  },
  {
    title: 'Weekly Goals',
    description: 'Set a weekly activity target and celebrate steady progress.',
    icon: Target,
  },
  {
    title: 'Progress Statistics',
    description: 'Understand your trends with clear, helpful activity insights.',
    icon: BarChart3,
  },
  {
    title: 'Habit Management',
    description: 'Create, update, and organize the habits that matter to you.',
    icon: ListChecks,
  },
  {
    title: 'Activity History',
    description: 'Look back on your check-ins and see how far you have come.',
    icon: History,
  },
]

const steps = [
  {
    title: 'Create Your Habits',
    description: 'Choose a few positive habits and make them part of your routine.',
    icon: ListChecks,
  },
  {
    title: 'Track Your Progress',
    description: 'Check in as you go and use your activity history to stay aware.',
    icon: CheckCircle2,
  },
  {
    title: 'Reach Your Goals',
    description: 'Build consistency over time and celebrate each milestone.',
    icon: Trophy,
  },
]

const technologies = [
  'React',
  'JavaScript',
  'Vite',
  'Tailwind CSS',
  'React Router DOM',
  'Chart.js',
  'localStorage',
  'Fetch API',
]

function About() {
  const [currentYear] = useState(() => new Date().getFullYear())

  return (
    <div className="hf-page hf-about-page">
      <section aria-labelledby="about-hero-title" className="hf-about-hero hf-card">
        <div className="hf-about-hero-copy">
          <div className="hf-about-brand">
            <span className="hf-about-brand-mark">
              <Sprout aria-hidden="true" size={21} strokeWidth={2} />
            </span>
            <span>
              <strong>HabitFlow</strong>
              <small>GROW AT YOUR PACE</small>
            </span>
          </div>
          <p className="hf-page-eyebrow">A GENTLER WAY TO GROW</p>
          <h1 className="hf-about-hero-title" id="about-hero-title">
            Build Better Habits,
            <span> One Day at a Time.</span>
          </h1>
          <p className="hf-about-hero-description">
            Make space for the routines that help you feel your best. HabitFlow
            turns small daily actions into progress you can see.
          </p>
        </div>
        <div aria-hidden="true" className="hf-about-illustration">
          <div className="hf-about-orbit hf-about-orbit-outer" />
          <div className="hf-about-orbit hf-about-orbit-inner" />
          <span className="hf-about-illustration-core">
            <Sprout size={48} strokeWidth={1.4} />
          </span>
          <span className="hf-about-float hf-about-float-sparkle">
            <Sparkles size={18} />
          </span>
          <span className="hf-about-float hf-about-float-check">
            <CheckCircle2 size={19} />
          </span>
        </div>
      </section>

      <section aria-label="About and mission" className="hf-about-intro-grid">
        <Card className="hf-about-info-card">
          <p className="hf-card-eyebrow">A LITTLE ABOUT US</p>
          <h2 className="hf-section-title">About HabitFlow</h2>
          <p className="hf-about-body">
            HabitFlow is a habit tracker designed to make personal growth feel
            simple and encouraging. It helps you build positive habits, record
            daily activity, monitor your progress, and work toward weekly goals
            at your own pace.
          </p>
          <span className="hf-about-card-accent">
            <ArrowRight aria-hidden="true" size={16} />
            Small actions, meaningful momentum
          </span>
        </Card>

        <Card className="hf-about-mission-card">
          <span aria-hidden="true" className="hf-about-mission-icon">
            <Sparkles size={19} />
          </span>
          <p className="hf-card-eyebrow">OUR MISSION</p>
          <h2 className="hf-about-mission-quote">
            “Small steps, steady change.”
          </h2>
          <p className="hf-about-body">
            Lasting habits are built through consistency, not perfection. We’re
            here to help you keep showing up, recognize the effort you make,
            and grow one day at a time.
          </p>
        </Card>
      </section>

      <section aria-labelledby="about-features-title" className="hf-about-section">
        <div className="hf-about-section-heading">
          <div>
            <p className="hf-page-eyebrow">MADE FOR YOUR EVERYDAY</p>
            <h2 className="hf-page-title" id="about-features-title">
              A little support goes a long way.
            </h2>
          </div>
          <p className="hf-about-section-description">
            Everything you need to build a routine that feels like yours.
          </p>
        </div>
        <div className="hf-about-feature-grid">
          {features.map(({ title, description, icon: Icon }, index) => (
            <Card className="hf-about-feature-card" key={title}>
              <span className={`hf-about-feature-icon tone-${index % 4}`}>
                <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-steps-title" className="hf-about-steps-section">
        <div className="hf-about-section-heading">
          <div>
            <p className="hf-page-eyebrow">YOUR JOURNEY</p>
            <h2 className="hf-section-title" id="about-steps-title">
              How it works
            </h2>
          </div>
          <p className="hf-about-section-description">
            Three simple steps to help good habits take root.
          </p>
        </div>
        <div className="hf-about-steps-grid">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <Card className="hf-about-step-card" key={title}>
              <span className="hf-about-step-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="hf-about-step-icon">
                <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-tech-title" className="hf-about-tech-section">
        <div>
          <p className="hf-page-eyebrow">BUILT WITH CARE</p>
          <h2 className="hf-section-title" id="about-tech-title">
            Technology stack
          </h2>
          <p className="hf-about-tech-copy">
            Thoughtful tools power a calm, responsive habit-tracking experience.
          </p>
        </div>
        <ul className="hf-about-tech-list">
          {technologies.map((technology) => (
            <li key={technology}>
              <span aria-hidden="true" />
              {technology}
            </li>
          ))}
        </ul>
      </section>

      <footer className="hf-about-footer">
        <div className="hf-about-footer-brand">
          <span className="hf-about-footer-mark">
            <Sprout aria-hidden="true" size={17} />
          </span>
          <span>
            <strong>HabitFlow</strong>
            <small>Small steps, steady change.</small>
          </span>
        </div>
        <p>© {currentYear} HabitFlow. Grow at your pace.</p>
      </footer>
    </div>
  )
}

export default About
