import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Toast from './components/Toast'
import Home from './pages/Home'
import { sampleItems } from './data/sampleItems'

export default function App() {
  const [items, setItems] = useState(sampleItems)
  const [activeFilter, setActiveFilter] = useState('All')
  const [toast, setToast] = useState(null)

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
    <div className="relative min-h-screen bg-surface-50 dark:bg-surface-950 transition-colors duration-300">

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br 
          from-orange-50 via-slate-50 to-sky-50
          dark:from-slate-950 dark:via-slate-900 dark:to-black
          pointer-events-none" />

      {/* Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px]
            bg-orange-400/20 blur-[140px] rounded-full" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px]
            bg-blue-500/20 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10">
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

    </div>
  )
}