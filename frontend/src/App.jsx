import React, { useEffect, useMemo, useState } from 'react'
import { getRecipes, searchRecipes } from './api'
import RatingStars from './components/RatingStars'
import Drawer from './components/Drawer'

const opOptions = ['>=','<=','>','<','=']

export default function App() {
  const [recipes, setRecipes] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(15)
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState(null)

  // filters
  const [title, setTitle] = useState('')
  const [cuisine, setCuisine] = useState('')
  const [ratingOp, setRatingOp] = useState('>=')
  const [ratingVal, setRatingVal] = useState('')
  const [calOp, setCalOp] = useState('<=')
  const [calVal, setCalVal] = useState('')
  const [timeOp, setTimeOp] = useState('<=')
  const [timeVal, setTimeVal] = useState('')

  const hasFilters = useMemo(() => {
    return title || cuisine || ratingVal || calVal || timeVal
  }, [title, cuisine, ratingVal, calVal, timeVal])

  async function loadPage(p = page, l = limit) {
    setLoading(true)
    try {
      const data = await getRecipes(p, l)
      setRecipes(data.data || [])
      setTotal(data.total || 0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadPage(1, limit) }, [limit])

  async function onSearch() {
    setLoading(true)
    try {
      const params = {}
      if (title) params.title = title
      if (cuisine) params.cuisine = cuisine
      if (ratingVal) params.rating = ratingOp + ratingVal
      if (calVal) params.calories = calOp + calVal
      if (timeVal) params.total_time = timeOp + timeVal
      const data = await searchRecipes(params)
      setRecipes(data.data || [])
      setTotal(data.count || 0)
      setPage(1)
    } finally {
      setLoading(false)
    }
  }

  function resetFilters() {
    setTitle(''); setCuisine(''); setRatingVal(''); setCalVal(''); setTimeVal('')
    loadPage(1, limit)
  }

  const totalPages = Math.ceil(total / limit) || 1

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Securin Recipes</h1>

      <div className="bg-white p-4 rounded-2xl shadow mb-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="border rounded-xl p-2" placeholder="Filter by Title (contains)"
                 value={title} onChange={e => setTitle(e.target.value)} />
          <input className="border rounded-xl p-2" placeholder="Cuisine (exact)"
                 value={cuisine} onChange={e => setCuisine(e.target.value)} />

          <div className="flex gap-2">
            <select className="border rounded-xl p-2" value={ratingOp} onChange={e => setRatingOp(e.target.value)}>
              {opOptions.map(o => <option key={o}>{o}</option>)}
            </select>
            <input className="border rounded-xl p-2 flex-1" placeholder="Rating e.g. 4.5"
                   value={ratingVal} onChange={e => setRatingVal(e.target.value)} />
          </div>

          <div className="flex gap-2">
            <select className="border rounded-xl p-2" value={calOp} onChange={e => setCalOp(e.target.value)}>
              {opOptions.map(o => <option key={o}>{o}</option>)}
            </select>
            <input className="border rounded-xl p-2 flex-1" placeholder="Calories e.g. 400"
                   value={calVal} onChange={e => setCalVal(e.target.value)} />
          </div>

          <div className="flex gap-2">
            <select className="border rounded-xl p-2" value={timeOp} onChange={e => setTimeOp(e.target.value)}>
              {opOptions.map(o => <option key={o}>{o}</option>)}
            </select>
            <input className="border rounded-xl p-2 flex-1" placeholder="Total Time mins e.g. 120"
                   value={timeVal} onChange={e => setTimeVal(e.target.value)} />
          </div>
        </div>

        <div className="flex gap-2 mt-3">
          <button className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700" onClick={onSearch}>Search</button>
          <button className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200" onClick={resetFilters}>Reset</button>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-gray-600">Per page</span>
            <select className="border rounded-xl p-2" value={limit} onChange={e => setLimit(parseInt(e.target.value))}>
              {[15,20,25,30,40,50].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">Title</th>
              <th className="text-left p-3">Cuisine</th>
              <th className="text-left p-3">Rating</th>
              <th className="text-left p-3">Total Time</th>
              <th className="text-left p-3">Serves</th>
            </tr>
          </thead>
          <tbody>
            {recipes.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  {hasFilters ? 'No results found' : 'No data available'}
                </td>
              </tr>
            )}
            {recipes.map((r) => (
              <tr key={r._id} className="border-t hover:bg-gray-50 cursor-pointer" onClick={() => setSelected(r)}>
                <td className="p-3">
                  <div className="truncate max-w-xs" title={r.title}>{r.title}</div>
                </td>
                <td className="p-3">{r.cuisine || '—'}</td>
                <td className="p-3"><RatingStars value={r.rating} /></td>
                <td className="p-3">{r.total_time ?? '—'}</td>
                <td className="p-3">{r.serves || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!hasFilters && recipes.length > 0 && (
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-600">Total: {total}</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-lg bg-gray-100"
                    disabled={page<=1}
                    onClick={() => { const p = Math.max(1, page-1); setPage(p); loadPage(p, limit) }}>Prev</button>
            <span className="px-3 py-1 rounded-lg bg-white border">Page {page} / {totalPages}</span>
            <button className="px-3 py-1 rounded-lg bg-gray-100"
                    disabled={page>=totalPages}
                    onClick={() => { const p = Math.min(totalPages, page+1); setPage(p); loadPage(p, limit) }}>Next</button>
          </div>
        </div>
      )}

      <Drawer open={!!selected} recipe={selected} onClose={() => setSelected(null)} />
      {loading && <div className="fixed bottom-4 right-4 bg-black text-white px-3 py-2 rounded-lg text-sm">Loading…</div>}
    </div>
  )
}
