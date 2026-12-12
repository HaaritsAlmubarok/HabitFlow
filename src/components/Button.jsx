function Button({
  children,
  className = '',
  icon: Icon,
  variant = 'primary',
  ...props
}) {
  return (
    <button
      className={`hf-button hf-button-${variant} ${className}`}
      type="button"
      {...props}
    >
      {Icon && <Icon aria-hidden="true" size={18} strokeWidth={1.8} />}
      {children}
    </button>
  )
}

export default Button
