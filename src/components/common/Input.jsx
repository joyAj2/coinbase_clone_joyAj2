function Input({
  label,
  id,
  error,
  className = '',
  containerClassName = '',
  ...rest
}) {
  const hasError = Boolean(error)
  const inputClasses = [
    'w-full rounded-xl border px-4 py-3 text-sm outline-none transition',
    hasError
      ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-200'
      : 'border-slate-300 focus:border-coinbase-blue focus:ring-2 focus:ring-blue-200',
  ].join(' ')

  return (
    <div className={containerClassName || className}>
      {label ? (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
          {label}
        </label>
      ) : null}
      <input id={id} className={inputClasses} aria-invalid={hasError} aria-describedby={hasError ? `${id}-error` : undefined} {...rest} />
      {hasError && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default Input
