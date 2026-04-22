import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { XMarkIcon } from '@heroicons/react/24/outline'
import Button from '../common/Button'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/learn', label: 'Learn' },
]

function MobileMenu({ isOpen, onClose }) {
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    onClose()
  }, [location.pathname])

  if (!isOpen) return null

  const linkClass = ({ isActive }) =>
    `block py-3 text-base font-medium transition ${isActive ? 'text-coinbase-blue' : 'text-slate-900 hover:text-coinbase-blue'}`

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-slate-900/50 transition-opacity lg:hidden"
        aria-hidden
        onClick={onClose}
      />
      <aside
        className="fixed top-0 right-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-xl transition-transform duration-300 ease-out lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <span className="text-lg font-semibold text-slate-900">Menu</span>
          <button
            type="button"
            onClick={onClose}
            className="-m-2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close menu"
          >
            <XMarkIcon className="size-6" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-auto p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              onClick={onClose}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-6">
            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="rounded-full border border-slate-200 py-3 text-center text-base font-semibold text-slate-900 hover:bg-slate-50"
                  onClick={onClose}
                >
                  Profile
                </Link>
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={async () => {
                    await logout()
                    onClose()
                  }}
                >
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full border border-slate-200 py-3 text-center text-base font-semibold text-slate-900 hover:bg-slate-50"
                  onClick={onClose}
                >
                  Sign In
                </Link>
                <Button to="/register" fullWidth onClick={onClose}>
                  Get Started
                </Button>
              </>
            )}
          </div>
        </nav>
      </aside>
    </>
  )
}

export default MobileMenu
