import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Bars3Icon } from '@heroicons/react/24/outline'
import PageContainer from './PageContainer'
import MobileMenu from './MobileMenu'
import Button from '../common/Button'
import coinbaseLogo from '../../assets/coinbase.png'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/learn', label: 'Learn' },
]

const SCROLL_THRESHOLD = 24

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()
  const isHome = location.pathname === '/'
  const isTransparent = isHome && !scrolled

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkClasses = ({ isActive }) =>
    `text-sm font-medium transition ${isActive ? 'text-coinbase-blue' : isTransparent ? 'text-slate-700 hover:text-slate-900' : 'text-slate-900 hover:text-coinbase-blue'}`

  const headerClasses = [
    'sticky top-0 z-30 transition-colors duration-200',
    isTransparent ? 'bg-transparent border-transparent' : 'border-b border-slate-200 bg-white',
  ].join(' ')

  return (
    <header className={headerClasses}>
      <PageContainer className="flex h-16 items-center justify-between sm:h-[72px]">
        <Link
          to="/"
          className="inline-flex items-center"
        >
          <img
            src={coinbaseLogo}
            alt="Coinbase"
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClasses}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {isAuthenticated ? (
            <>
              <NavLink
                to="/profile"
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${isTransparent ? 'text-slate-700 hover:bg-slate-100/80' : 'text-slate-900 hover:bg-slate-100'}`}
              >
                Profile
              </NavLink>
              <Button variant="secondary" size="md" onClick={logout}>
                Log Out
              </Button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${isTransparent ? 'text-slate-700 hover:bg-slate-100/80' : 'text-slate-900 hover:bg-slate-100'}`}
              >
                Sign In
              </NavLink>
              <Button
                to="/register"
                variant="primary"
                size="md"
              >
                Get Started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className={`rounded-lg p-2 lg:hidden ${isTransparent ? 'text-slate-900 hover:bg-slate-100/80' : 'text-slate-900 hover:bg-slate-100'}`}
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <Bars3Icon className="size-6" />
        </button>
      </PageContainer>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}

export default Navbar
