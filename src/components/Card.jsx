function Card({ children, className = '' }) {
  return <section className={`hf-card ${className}`}>{children}</section>
}

export default Card
