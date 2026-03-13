import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Toast  from './components/Toast'
import Home   from './pages/Home'
import { sampleItems } from './data/sampleItems'

export default function App() {
  const [items,        setItems]        = useState(sampleItems)
  const [activeFilter, setActiveFilter] = useState('All')
  const [toast,        setToast]        = useState(null)

  const handleAddItem = useCallback((newItem) => {
    setItems(prev => [newItem, ...prev])
    setActiveFilter('All')
    setToast({
      message: `"${newItem.name}" has been added as a ${newItem.category} item. Thank you!`,
      type: 'success',
    })
    setTimeout(() => {
      document.getElementById('items')?.scrollIntoView({ behavior: 'smooth' })
    }, 350)
  }, [])

  const scrollToReport = () =>
    document.getElementById('report')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 transition-colors duration-300">
      <Navbar onReportClick={scrollToReport} />
      <main>
        <Home
          items={items}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onAddItem={handleAddItem}
        />
      </main>
      {toast && (
        <Toast
          key={Date.now()}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}
