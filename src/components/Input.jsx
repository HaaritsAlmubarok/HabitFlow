function Input({ className = '', icon: Icon, ...props }) {
  return (
    <div className="hf-input-wrap">
      {Icon && <Icon aria-hidden="true" className="hf-input-icon" size={17} />}
      <input className={`hf-input ${className}`} {...props} />
    </div>
  )
}

export default Input
