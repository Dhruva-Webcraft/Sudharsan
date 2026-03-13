import { useEffect, useState } from 'react'

export default function Toast({ message, type = 'success', onClose, duration = 4500 }) {
  const [leaving, setLeaving] = useState(false)

  const dismiss = () => {
    setLeaving(true)
    setTimeout(onClose, 350)
  }

  useEffect(() => {
    const t = setTimeout(dismiss, duration)
    return () => clearTimeout(t)
  }, []) // eslint-disable-line

  const isSuccess = type === 'success'

  return (
    <div
      role="alert"
      aria-live="polite"
      className={[
        'fixed bottom-6 right-5 z-[100] w-full max-w-sm',
        leaving ? 'animate-[toastLeave_0.35s_ease-in_forwards]' : 'animate-toast-enter',
      ].join(' ')}
    >
      <div className="card overflow-hidden shadow-2xl dark:shadow-black/60">
        {/* Top accent */}
        <div className={`h-1 w-full ${isSuccess ? 'bg-found' : 'bg-lost'}`} />

        <div className="flex items-start gap-3.5 p-4">
          <div className={[
            'w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 text-xl',
            isSuccess
              ? 'bg-found-light dark:bg-found/15'
              : 'bg-lost-light  dark:bg-lost/15',
          ].join(' ')}>
            {isSuccess ? '✅' : '⚠️'}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-heading font-bold text-sm text-surface-900 dark:text-white mb-0.5">
              {isSuccess ? 'Item Reported!' : 'Something went wrong'}
            </p>
            <p className="font-body text-sm text-slate-500 dark:text-slate-400 leading-snug">
              {message}
            </p>
          </div>

          <button
            onClick={dismiss}
            className="shrink-0 w-6 h-6 rounded-lg flex items-center justify-center
                       text-slate-400 hover:text-slate-600 dark:hover:text-slate-300
                       hover:bg-slate-100 dark:hover:bg-white/10
                       transition-colors duration-150"
            aria-label="Dismiss"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24"
                 stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="px-4 pb-3">
          <div className="h-0.5 rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full ${isSuccess ? 'bg-found' : 'bg-lost'}`}
              style={{ animation: `shrinkWidth ${duration}ms linear forwards` }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shrinkWidth {
          from { width: 100%; }
          to   { width: 0%;   }
        }
        @keyframes toastLeave {
          from { transform: translateX(0)     scale(1);   opacity: 1; }
          to   { transform: translateX(110%)  scale(0.9); opacity: 0; }
        }
      `}</style>
    </div>
  )
}