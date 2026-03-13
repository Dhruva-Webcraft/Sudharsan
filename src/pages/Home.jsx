import Hero           from '../components/Hero'
import FilterBar      from '../components/FilterBar'
import ItemList       from '../components/ItemList'
import ReportItemForm from '../components/ReportItemForm'

export default function Home({ items, activeFilter, onFilterChange, onAddItem }) {
  const filtered = activeFilter === 'All'
    ? items
    : items.filter(i => i.category === activeFilter)

  const counts = {
    Lost:  items.filter(i => i.category === 'Lost').length,
    Found: items.filter(i => i.category === 'Found').length,
  }

  const scrollToReport = () =>
    document.getElementById('report')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Hero totalItems={items.length} onReportClick={scrollToReport} />

      {/* Browse section */}
      <section id="items" className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="mb-10">
            <p className="eyebrow mb-3">— Community Listings —</p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-wide
                           text-surface-900 dark:text-white mb-3">
              BROWSE ITEMS
            </h2>
            <p className="font-body text-slate-500 dark:text-slate-400 max-w-lg">
              Scroll through the latest reports. Spot yours? Contact the reporter directly.
            </p>
          </div>

          <FilterBar
            active={activeFilter}
            onChange={onFilterChange}
            counts={counts}
            total={items.length}
          />

          <ItemList items={filtered} />
        </div>
      </section>

      <ReportItemForm onSubmit={onAddItem} />

      {/* Footer */}
      <footer className="border-t border-slate-100 dark:border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8
                        flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-400 to-orange-500
                            flex items-center justify-center text-base shadow-glow-sm">
              🔍
            </div>
            <span className="font-display text-xl tracking-wide text-surface-900 dark:text-white">
              LOST <span className="text-brand-500">&</span> FOUND
            </span>
          </div>
          <p className="font-mono text-xs text-slate-400 dark:text-slate-500 text-center">
            Hackathon 2024 · Reuniting people with their belongings
          </p>
          <p className="font-mono text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1">
            Built with <span className="text-lost">♥</span> using React + Vite + Tailwind
          </p>
        </div>
      </footer>
    </>
  )
}