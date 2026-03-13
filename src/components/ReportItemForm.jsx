import { useState, useRef } from 'react'

const EMPTY = {
  name: '', description: '', date: '',
  category: 'Lost', location: '',
  imageFile: null, imagePreview: null,
}

const UploadIcon = () => (
  <svg className="w-8 h-8 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24"
       stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5
         m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
  </svg>
)

export default function ReportItemForm({ onSubmit }) {
  const [form,       setForm]       = useState(EMPTY)
  const [errors,     setErrors]     = useState({})
  const [dragging,   setDragging]   = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const fileRef = useRef(null)

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name        = 'Item name is required'
    if (!form.description.trim()) e.description = 'Description is required'
    if (!form.date)               e.date        = 'Date is required'
    return e
  }

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }

  const loadImageFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (ev) =>
      setForm(f => ({ ...f, imageFile: file, imagePreview: ev.target.result }))
    reader.readAsDataURL(file)
  }

  const handleFileInput = (e) => loadImageFile(e.target.files[0])
  const handleDrop      = (e) => { e.preventDefault(); setDragging(false); loadImageFile(e.dataTransfer.files[0]) }
  const handleDragOver  = (e) => { e.preventDefault(); setDragging(true)  }
  const handleDragLeave = ()  => setDragging(false)
  const clearImage      = ()  => setForm(f => ({ ...f, imageFile: null, imagePreview: null }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 400))
    onSubmit({
      id:          Date.now(),
      name:        form.name.trim(),
      description: form.description.trim(),
      date:        form.date,
      category:    form.category,
      location:    form.location.trim() || undefined,
      image:       form.imagePreview || null,
    })
    setForm(EMPTY)
    setErrors({})
    setSubmitting(false)
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section id="report" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-50/40
                      to-transparent dark:via-brand-950/20 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="eyebrow mb-3">— Submit a Report —</p>
          <h2 className="font-display text-5xl sm:text-6xl tracking-wide
                         text-surface-900 dark:text-white mb-4">
            LOST OR<br /><span className="grad-text">FOUND?</span>
          </h2>
          <p className="font-body text-slate-500 dark:text-slate-400 text-base max-w-sm mx-auto">
            Add your item to the portal in seconds. The community will help reconnect it with its owner.
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate>

            {/* Category toggle */}
            <div className="mb-6">
              <label className="label">I am reporting a…</label>
              <div className="grid grid-cols-2 gap-3">
                {['Lost', 'Found'].map(cat => {
                  const active = form.category === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => set('category', cat)}
                      className={[
                        'flex items-center justify-center gap-2.5 py-3.5 rounded-2xl',
                        'font-heading font-bold text-sm transition-all duration-200 border-2',
                        active && cat === 'Lost'  ? 'bg-lost  text-white border-lost  shadow-glow-lost'  :
                        active && cat === 'Found' ? 'bg-found text-white border-found shadow-glow-found' :
                        'bg-surface-50 dark:bg-white/5 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20',
                      ].join(' ')}
                    >
                      <span className="text-xl">{cat === 'Lost' ? '❓' : '✅'}</span>
                      {cat} Item
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Name + Date */}
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="r-name" className="label">
                  Item Name <span className="text-lost font-normal">*</span>
                </label>
                <input
                  id="r-name"
                  type="text"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="e.g. Blue denim jacket"
                  className={`input ${errors.name ? 'input-error' : ''}`}
                  maxLength={80}
                />
                {errors.name && <p className="mt-1 text-xs text-lost font-mono">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="r-date" className="label">
                  Date <span className="text-lost font-normal">*</span>
                </label>
                <input
                  id="r-date"
                  type="date"
                  value={form.date}
                  onChange={e => set('date', e.target.value)}
                  max={today}
                  className={`input ${errors.date ? 'input-error' : ''}`}
                />
                {errors.date && <p className="mt-1 text-xs text-lost font-mono">{errors.date}</p>}
              </div>
            </div>

            {/* Description */}
            <div className="mb-4">
              <label htmlFor="r-desc" className="label">
                Description <span className="text-lost font-normal">*</span>
              </label>
              <textarea
                id="r-desc"
                rows={3}
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Describe the item — colour, size, brand, distinguishing marks…"
                className={`input resize-none ${errors.description ? 'input-error' : ''}`}
                maxLength={500}
              />
              <div className="flex justify-between mt-1">
                {errors.description
                  ? <p className="text-xs text-lost font-mono">{errors.description}</p>
                  : <span />}
                <span className="text-xs font-mono text-slate-300 dark:text-slate-600 ml-auto">
                  {form.description.length}/500
                </span>
              </div>
            </div>

            {/* Location */}
            <div className="mb-5">
              <label htmlFor="r-loc" className="label">
                Location{' '}
                <span className="text-slate-400 dark:text-slate-500 font-normal text-xs">(optional)</span>
              </label>
              <input
                id="r-loc"
                type="text"
                value={form.location}
                onChange={e => set('location', e.target.value)}
                placeholder="e.g. Central Library, 2nd floor"
                className="input"
                maxLength={100}
              />
            </div>

            {/* Image upload */}
            <div className="mb-7">
              <label className="label">
                Photo{' '}
                <span className="text-slate-400 dark:text-slate-500 font-normal text-xs">(optional)</span>
              </label>

              {form.imagePreview ? (
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-inset-top">
                  <img src={form.imagePreview} alt="Preview" className="w-full h-52 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 font-mono text-xs text-white/80
                                  bg-black/40 px-2 py-1 rounded-lg">
                    {form.imageFile?.name ?? 'preview'}
                  </div>
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60
                               hover:bg-black/80 flex items-center justify-center text-white
                               text-xs transition-colors duration-150"
                    aria-label="Remove image"
                  >✕</button>
                </div>
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileRef.current?.click()}
                  onKeyDown={e => e.key === 'Enter' && fileRef.current?.click()}
                  className={[
                    'flex flex-col items-center justify-center gap-3',
                    'border-2 border-dashed rounded-2xl p-10 cursor-pointer',
                    'transition-all duration-200 text-center',
                    dragging
                      ? 'border-brand-400 bg-brand-50 dark:bg-brand-900/20 scale-[1.01]'
                      : 'border-slate-200 dark:border-white/10 hover:border-brand-300 dark:hover:border-brand-700 hover:bg-surface-100 dark:hover:bg-white/5',
                  ].join(' ')}
                >
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileInput}
                  />
                  <UploadIcon />
                  <div>
                    <p className="font-heading font-semibold text-sm text-slate-600 dark:text-slate-300 mb-1">
                      Drop image here, or{' '}
                      <span className="text-brand-500 dark:text-brand-400">click to browse</span>
                    </p>
                    <p className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      PNG · JPG · WebP · max 10 MB
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Submit */}
            <button type="submit" disabled={submitting} className="btn btn-primary btn-lg w-full">
              {submitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10"
                            stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Submitting…
                </>
              ) : (
                <>
                  Submit Report
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24"
                       stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}