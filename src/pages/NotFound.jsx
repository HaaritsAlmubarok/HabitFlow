import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="hf-page hf-not-found">
      <Card className="hf-not-found-card">
        <p className="hf-page-eyebrow">404 · PAGE NOT FOUND</p>
        <h1 className="hf-page-title" id="not-found-title">
          This page could not be found.
        </h1>
        <p className="hf-page-description">
          The link may be incorrect, or the page may have moved.
        </p>
        <Link className="hf-button hf-button-primary" to="/">
          Return to Dashboard
        </Link>
      </Card>
    </section>
  )
}

export default NotFound
