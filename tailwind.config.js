/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        heading: ['"Outfit"', 'sans-serif'],
        body:    ['"Outfit"', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#fff8f0',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        lost: {
          light:   '#fef2f2',
          DEFAULT: '#ef4444',
          dark:    '#b91c1c',
          muted:   '#fca5a5',
        },
        found: {
          light:   '#f0fdf4',
          DEFAULT: '#22c55e',
          dark:    '#15803d',
          muted:   '#86efac',
        },
        surface: {
          0:   '#ffffff',
          50:  '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#070d1a',
        },
      },
      backgroundImage: {
        'hero-grid': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%23f97316' stroke-width='0.3' opacity='0.4'/%3E%3C/svg%3E")`,
        'hero-grid-dark': `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%23f97316' stroke-width='0.3' opacity='0.12'/%3E%3C/svg%3E")`,
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float':       'float 7s ease-in-out infinite',
        'float-slow':  'float 11s ease-in-out infinite',
        'float-fast':  'float 5s ease-in-out infinite',
        'spin-slow':   'spin 22s linear infinite',
        'ping-slow':   'ping 3s cubic-bezier(0,0,0.2,1) infinite',
        'slide-up':    'slideUp 0.5s cubic-bezier(0.22,1,0.36,1) both',
        'slide-down':  'slideDown 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in':     'fadeIn 0.4s ease-out both',
        'scale-in':    'scaleIn 0.35s cubic-bezier(0.22,1,0.36,1) both',
        'toast-enter': 'toastEnter 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        'bounce-x':    'bounceX 1.1s ease-in-out infinite',
        'pulse-ring':  'pulseRing 2.2s ease-out infinite',
        'shimmer':     'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%':     { transform: 'translateY(-16px) rotate(1deg)' },
          '66%':     { transform: 'translateY(-8px) rotate(-1deg)' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(28px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        slideDown: {
          '0%':   { transform: 'translateY(-16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',      opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%':   { transform: 'scale(0.93)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        toastEnter: {
          '0%':   { transform: 'translateX(115%) scale(0.85)', opacity: '0' },
          '100%': { transform: 'translateX(0) scale(1)',        opacity: '1' },
        },
        bounceX: {
          '0%,100%': { transform: 'translateX(0)' },
          '50%':     { transform: 'translateX(5px)' },
        },
        pulseRing: {
          '0%':   { transform: 'scale(1)',   opacity: '0.5' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow':            '0 0 40px rgba(249,115,22,0.35)',
        'glow-sm':         '0 0 20px rgba(249,115,22,0.25)',
        'glow-lost':       '0 0 28px rgba(239,68,68,0.3)',
        'glow-found':      '0 0 28px rgba(34,197,94,0.3)',
        'card':            '0 2px 20px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        'card-dark':       '0 2px 20px rgba(0,0,0,0.4),  0 1px 4px rgba(0,0,0,0.3)',
        'card-hover':      '0 12px 40px rgba(0,0,0,0.13), 0 4px 12px rgba(0,0,0,0.08)',
        'card-hover-dark': '0 12px 40px rgba(0,0,0,0.6),  0 4px 12px rgba(0,0,0,0.4)',
        'inset-top':       'inset 0 2px 4px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}