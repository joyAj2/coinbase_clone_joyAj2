import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDownIcon, GlobeAltIcon } from '@heroicons/react/24/outline'
import PageContainer from './PageContainer'

const footerColumns = [
  { heading: 'Products', links: ['Exchange', 'Wallet', 'Prime', 'Commerce'] },
  { heading: 'Company', links: ['About', 'Careers', 'Affiliates', 'Blog'] },
  { heading: 'Learn', links: ['Browse crypto', 'Crypto basics', 'Tips & tutorials'] },
  { heading: 'Legal', links: ['Privacy', 'Terms', 'Legal & compliance'] },
]

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
      aria-label={label}
    >
      {children}
    </a>
  )
}

function Footer() {
  const [languageOpen, setLanguageOpen] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    if (!languageOpen) return
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLanguageOpen(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [languageOpen])

  return (
    <footer className="border-t border-slate-200 bg-white">
      <PageContainer className="py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-semibold tracking-tight text-coinbase-blue">
              Coinbase
            </Link>
            <p className="text-sm text-slate-600">
              © {new Date().getFullYear()} Coinbase Clone. For educational use.
            </p>
            <p className="max-w-md text-sm text-slate-600">
              This is a demo project created for educational purposes only. Not affiliated with
              Coinbase, Inc. Do not use real financial data or passwords.
            </p>
            <div className="flex items-center gap-1">
              <SocialIcon href="#" label="Twitter">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="LinkedIn">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </SocialIcon>
            </div>
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLanguageOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
                aria-expanded={languageOpen}
                aria-haspopup="listbox"
              >
                <GlobeAltIcon className="size-5 text-slate-500" />
                English (US)
                <ChevronDownIcon className="size-4 text-slate-400" />
              </button>
              {languageOpen && (
                <ul
                  className="absolute left-0 top-full z-10 mt-1 min-w-[160px] rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
                  role="listbox"
                >
                  <li role="option" className="px-3 py-2 text-sm text-slate-900">English (US)</li>
                  <li role="option" className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">Español</li>
                  <li role="option" className="px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">Deutsch</li>
                </ul>
              )}
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#"
                        className="text-sm text-slate-600 transition hover:text-slate-900"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </footer>
  )
}

export default Footer
