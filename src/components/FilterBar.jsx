const FILTERS = [
  { key: 'All',   label: 'All Items', emoji: '🗂️' },
  { key: 'Lost',  label: 'Lost',      emoji: '❓' },
  { key: 'Found', label: 'Found',     emoji: '✅' },
]

export default function FilterBar({ active, onChange, counts, total }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

      <div className="flex items-center gap-2 flex-wrap">
        {FILTERS.map(({ key, label, emoji }) => {
          const isActive = active === key
          const count    = key === 'All' ? total : (counts[key] ?? 0)
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className={[
                'inline-flex items-center gap-2 px-4 py-2 rounded-2xl',
                'text-sm font-semibold font-heading',
                'transition-all duration-200 ease-out hover:-translate-y-0.5',
                isActive
                  ? key === 'Lost'
                    ? 'bg-lost text-white shadow-glow-lost'
                    : key === 'Found'
                    ? 'bg-found text-white shadow-glow-found'
                    : 'bg-brand-500 text-white shadow-glow-sm'
                  : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10',
              ].join(' ')}
            >
              <span className="text-base">{emoji}</span>
              <span>{label}</span>
              <span className={[
                'text-xs font-mono px-1.5 py-0.5 rounded-lg',
                isActive
                  ? 'bg-white/25 text-white'
                  : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400',
              ].join(' ')}>
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <p className="font-mono text-xs text-slate-400 dark:text-slate-500 shrink-0">
        Showing{' '}
        <span className="text-slate-700 dark:text-slate-300 font-semibold">
          {active === 'All' ? total : (counts[active] ?? 0)}
        </span>{' '}
        result{(active === 'All' ? total : (counts[active] ?? 0)) !== 1 ? 's' : ''}
      </p>
    </div>
  )
}