export default function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-body text-sm font-semibold tracking-wide transition-all duration-500 ease-editorial focus-visible:outline-2'

  const variants = {
    primary:
      'bg-champagne text-charcoal hover:bg-champagne-light hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-10px_rgba(212,155,141,0.6)] active:translate-y-0',
    outline:
      'border border-champagne/60 text-pearl hover:bg-champagne hover:text-charcoal hover:-translate-y-0.5',
    ghost:
      'text-charcoal hover:text-champagne-deep underline underline-offset-4 decoration-champagne/50 hover:decoration-champagne-deep',
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}
