import { useState, useEffect } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const stored = localStorage.getItem('lfp-theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('lfp-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('lfp-theme', 'light')
    }
  }, [dark])

  return (
    <button
      onClick={() => setDark(d => !d)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={[
        'relative w-[52px] h-7 rounded-full',
        'transition-all duration-300 ease-out',
        'focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2',
        'focus:ring-offset-white dark:focus:ring-offset-surface-950',
        dark
          ? 'bg-gradient-to-r from-slate-700 to-slate-800 shadow-inner'
          : 'bg-gradient-to-r from-brand-400 to-orange-400 shadow-glow-sm',
      ].join(' ')}
    >
      <span
        className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[13px] leading-none select-none"
        style={{ opacity: dark ? 0 : 0.9, transition: 'opacity 0.2s' }}
        aria-hidden
      >☀️</span>

      <span
        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[13px] leading-none select-none"
        style={{ opacity: dark ? 0.9 : 0, transition: 'opacity 0.2s' }}
        aria-hidden
      >🌙</span>

      <span
        className={[
          'absolute top-[3px] w-[22px] h-[22px] rounded-full bg-white',
          'shadow-md transition-all duration-300 ease-out',
          dark ? 'left-[26px]' : 'left-[3px]',
        ].join(' ')}
      />
    </button>
  )
}