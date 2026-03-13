import { useState } from 'react'

const CalendarIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25
         2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021
         18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
)

const PinIcon = () => (
  <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
)

function fmtDate(str) {
  return new Date(str).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

export default function ItemCard({ item }) {
  const [imgErr, setImgErr] = useState(false)
  const isLost = item.category === 'Lost'

  return (
    <article className="card card-hover group relative flex flex-col overflow-hidden animate-scale-in">

      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-surface-800 shrink-0">
        {!imgErr && item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgErr(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <span className="text-5xl opacity-20">🖼️</span>
            <span className="font-mono text-xs text-slate-300 dark:text-slate-600">No image</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badge */}
        <div className="absolute top-3 left-3">
          <span className={isLost ? 'badge-lost' : 'badge-found'}>
            <span className={[
              'w-1.5 h-1.5 rounded-full animate-pulse',
              isLost ? 'bg-lost' : 'bg-found',
            ].join(' ')} />
            {item.category}
          </span>
        </div>

        {/* Shimmer on hover */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-shimmer
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4">
        <h3 className="font-heading font-bold text-base text-surface-900 dark:text-white
                       line-clamp-1 mb-1.5
                       group-hover:text-brand-500 dark:group-hover:text-brand-400
                       transition-colors duration-200">
          {item.name}
        </h3>

        <p className="font-body text-sm text-slate-500 dark:text-slate-400
                      leading-relaxed line-clamp-2 flex-1 mb-4">
          {item.description}
        </p>

        {/* Meta */}
        <div className="pt-3 border-t border-slate-100 dark:border-white/5 space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400 dark:text-slate-500">
            <CalendarIcon />
            <span>{fmtDate(item.date)}</span>
          </div>
          {item.location && (
            <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400 dark:text-slate-500 truncate">
              <PinIcon />
              <span className="truncate">{item.location}</span>
            </div>
          )}
        </div>
      </div>

      {/* Hover left accent border */}
      <div className={[
        'absolute left-0 top-0 bottom-0 w-[3px] rounded-l-3xl',
        'scale-y-0 group-hover:scale-y-100',
        'transition-transform duration-300 origin-bottom',
        isLost ? 'bg-lost' : 'bg-found',
      ].join(' ')} />
    </article>
  )
}