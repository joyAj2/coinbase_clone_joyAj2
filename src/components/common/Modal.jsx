import { useEffect } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'

function Modal({
  isOpen,
  onClose,
  title,
  children,
  showCloseButton = true,
  closeOnOverlayClick = true,
  className = '',
}) {
  useEffect(() => {
    if (!isOpen) return
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) onClose?.()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      <div
        className="absolute inset-0 bg-slate-900/60 transition-opacity"
        aria-hidden
        onClick={handleOverlayClick}
      />
      <div
        className={`relative w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl ${className}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          {title && (
            <h2 id="modal-title" className="text-xl font-semibold text-slate-900">
              {title}
            </h2>
          )}
          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              className="-m-2 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-coinbase-blue focus:ring-offset-2"
              aria-label="Close"
            >
              <XMarkIcon className="size-5" />
            </button>
          )}
        </div>
        <div className={title || showCloseButton ? 'mt-4' : ''}>{children}</div>
      </div>
    </div>
  )
}

export default Modal
