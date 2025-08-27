import React from 'react'

export default function RatingStars({ value }) {
  const max = 5
  const v = typeof value === 'number' ? Math.max(0, Math.min(value, max)) : 0
  const full = Math.floor(v)
  const half = v - full >= 0.5
  const empty = max - full - (half ? 1 : 0)

  return (
    <div className="flex items-center gap-0.5 text-yellow-500">
      {Array.from({ length: full }).map((_, i) => <span key={'f'+i}>★</span>)}
      {half && <span>☆</span>}
      {Array.from({ length: empty }).map((_, i) => <span key={'e'+i} className="text-gray-300">★</span>)}
      <span className="ml-2 text-xs text-gray-500">{value ?? '-'}</span>
    </div>
  )
}
