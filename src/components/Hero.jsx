import { useState, useEffect } from 'react'
import ThemeToggle from './ThemeToggle'

const MenuIcon = ({ open }) =>
  open ? (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ) : (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )

const navLinks = [
  { href: '#items', label: 'Browse Items' },
  { href: '#report', label: 'Report Item' },
]

export default function Navbar({ onReportClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleReportClick = () => {
    setMobileOpen(false)
    onReportClick()
  }

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'glass shadow-lg shadow-black/5 dark:shadow-black/30'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-400 to-orange-500 shadow-glow-sm group-hover:shadow-glow transition-all duration-300" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-400 to-orange-500 animate-ping-slow opacity-30" />
              <span className="relative z-10 flex items-center justify-center w-full h-full text-lg">🔍</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-2xl tracking-wider text-surface-900 dark:text-white">
                LOST <span className="text-brand-500">&</span> FOUND
              </span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-slate-400 dark:text-slate-500 uppercase -mt-0.5 hidden sm:block">
                Portal
              </span>
            </div>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="px-4 py-2 rounded-xl text-sm font-medium font-heading
                           text-slate-600 dark:text-slate-300
                           hover:text-brand-500 dark:hover:text-brand-400
                           hover:bg-brand-50 dark:hover:bg-brand-500/10
                           transition-all duration-150"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-1" />
            <button onClick={onReportClick} className="btn btn-primary btn-sm">
              + Report Item
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="btn btn-ghost btn-sm !px-2.5 !py-2"
              aria-label="Toggle menu"
            >
              <MenuIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 z-40 md:hidden animate-slide-down">
          <div className="glass border-t border-white/20 dark:border-white/5 shadow-xl px-5 py-5 flex flex-col gap-2">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-semibold font-heading
                           text-slate-700 dark:text-slate-200
                           hover:bg-brand-50 dark:hover:bg-brand-500/10
                           hover:text-brand-600 dark:hover:text-brand-400
                           transition-colors duration-150"
              >
                {label}
              </a>
            ))}
            <button
              onClick={handleReportClick}
              className="btn btn-primary btn-md mt-2 w-full"
            >
              + Report Item
            </button>
          </div>
        </div>
      )}
    </>
  )
}