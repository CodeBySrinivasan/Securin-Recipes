import React from 'react'
export default function Drawer({ open, onClose, recipe }) {
  return (
    <div className={`${open ? 'fixed' : 'hidden'} inset-0 z-50`}>
      <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl p-6 overflow-y-auto">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold">{recipe?.title}</h2>
            <p className="text-sm text-gray-500">{recipe?.cuisine || '—'}</p>
          </div>
          <button onClick={onClose} className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200">Close</button>
        </div>

        <div className="mt-4 space-y-2">
          <div><span className="font-medium">Total Time:</span> {recipe?.total_time ?? '-'} mins</div>
          <details className="mt-1">
            <summary className="cursor-pointer select-none text-sm text-gray-700">Prep & Cook Time</summary>
            <div className="mt-1 text-sm">
              <div>Prep: {recipe?.prep_time ?? '-'} mins</div>
              <div>Cook: {recipe?.cook_time ?? '-'} mins</div>
            </div>
          </details>
          <div className="mt-2">
            <span className="font-medium">Serves:</span> {recipe?.serves || '—'}
          </div>
          <div className="mt-3">
            <span className="font-medium">Description</span>
            <p className="text-sm text-gray-700 mt-1 whitespace-pre-line">{recipe?.description || '—'}</p>
          </div>

          <div className="mt-4">
            <span className="font-medium">Nutrients</span>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="text-left p-2">Field</th>
                    <th className="text-left p-2">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {['calories','carbohydrateContent','cholesterolContent','fiberContent','proteinContent','saturatedFatContent','sodiumContent','sugarContent','fatContent'].map(k => (
                    <tr key={k} className="border-t">
                      <td className="p-2">{k}</td>
                      <td className="p-2">{recipe?.nutrients?.[k] ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
