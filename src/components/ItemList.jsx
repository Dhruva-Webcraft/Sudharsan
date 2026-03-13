import ItemCard from './ItemCard'

export default function ItemList({ items }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        <div className="w-24 h-24 rounded-4xl glass flex items-center justify-center
                        text-5xl mb-5 shadow-card dark:shadow-card-dark">
          🔭
        </div>
        <h3 className="font-heading font-bold text-xl text-slate-700 dark:text-slate-300 mb-2">
          Nothing to show
        </h3>
        <p className="font-body text-sm text-slate-400 dark:text-slate-500 max-w-xs leading-relaxed">
          No items match the selected filter. Try a different category, or be the first to report one!
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {items.map(item => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}