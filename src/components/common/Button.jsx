import { Link } from 'react-router-dom'
import { ArrowPathIcon } from '@heroicons/react/24/outline'

const variants = {
  primary:
    'bg-coinbase-blue text-white border-coinbase-blue hover:bg-coinbase-blue-hover focus-visible:ring-coinbase-blue shadow-[0_1px_2px_rgba(16,24,40,0.08)]',
  secondary:
    'bg-white text-slate-900 border-slate-200 hover:bg-slate-50 hover:border-slate-300 focus-visible:ring-slate-400',
  ghost:
    'bg-transparent text-slate-700 border-transparent hover:bg-slate-100 focus-visible:ring-slate-400',
}

const sizes = {
  sm: 'h-9 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-5 text-base gap-2',
}

function baseClasses(variant, size, fullWidth, disabled, className) {
  const widthClass = fullWidth ? 'w-full justify-center' : 'inline-flex'
  const disabledClass = disabled ? 'opacity-60 cursor-not-allowed' : ''
  return `${widthClass} items-center rounded-full border font-semibold leading-none transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${sizes[size]} ${disabledClass} ${className}`.trim()
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  type = 'button',
  fullWidth = false,
  loading = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const isDisabled = disabled || loading
  const classes = baseClasses(variant, size, fullWidth, isDisabled, className)

  const content = (
    <>
      {loading && (
        <ArrowPathIcon className="size-4 shrink-0 animate-spin" aria-hidden />
      )}
      {children}
    </>
  )

  if (to && !loading) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading}
      {...rest}
    >
      {content}
    </button>
  )
}

export default Button
