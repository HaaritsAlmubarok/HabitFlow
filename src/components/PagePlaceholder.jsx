import { ArrowUpRight, Sparkles } from 'lucide-react'
import Card from './Card.jsx'

function PagePlaceholder({ title, description }) {
  return (
    <section className="hf-page">
      <div className="hf-page-heading">
        <p className="hf-page-eyebrow">YOUR JOURNEY</p>
        <h1 className="hf-page-title">{title}</h1>
        <p className="hf-page-description">{description}</p>
      </div>

      <Card className="hf-welcome-card">
        <div className="hf-welcome-content">
          <span className="hf-welcome-icon">
            <Sparkles aria-hidden="true" size={20} />
          </span>
          <p className="hf-card-eyebrow">A FRESH START</p>
          <h2 className="hf-card-title">Make room for good habits.</h2>
          <p className="hf-card-description">
            Your space is ready. A little consistency can make a meaningful
            difference over time.
          </p>
          <span aria-hidden="true" className="hf-card-link">
            Your next chapter <ArrowUpRight size={16} />
          </span>
        </div>
        <div aria-hidden="true" className="hf-welcome-art">
          <div className="hf-art-orbit hf-art-orbit-outer" />
          <div className="hf-art-orbit hf-art-orbit-inner" />
          <div className="hf-art-core">
            <Sparkles size={32} strokeWidth={1.4} />
          </div>
        </div>
      </Card>
    </section>
  )
}

export default PagePlaceholder
