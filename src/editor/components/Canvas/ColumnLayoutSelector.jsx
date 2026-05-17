import { useEffect, useRef, useState } from 'react'

const layouts = [
  { id: '1', label: '1 Column', columns: [{ flex: 1 }], preview: [100] },
  { id: '2', label: '2 Columns', columns: [{ flex: 1 }, { flex: 1 }], preview: [50, 50] },
  { id: '3', label: '3 Columns', columns: [{ flex: 1 }, { flex: 1 }, { flex: 1 }], preview: [33, 33, 33] },
  { id: '4', label: '4 Columns', columns: [{ flex: 1 }, { flex: 1 }, { flex: 1 }, { flex: 1 }], preview: [25, 25, 25, 25] },
  { id: '6', label: '6 Columns', columns: [{ flex: 1 }, { flex: 1 }, { flex: 1 }, { flex: 1 }, { flex: 1 }, { flex: 1 }], preview: [16, 16, 16, 16, 16, 16] },
  { id: '30-70', label: '30 / 70', columns: [{ flex: 0.43 }, { flex: 1 }], preview: [30, 70] },
  { id: '70-30', label: '70 / 30', columns: [{ flex: 1 }, { flex: 0.43 }], preview: [70, 30] },
  { id: '25-75', label: '25 / 75', columns: [{ flex: 0.33 }, { flex: 1 }], preview: [25, 75] },
]

export default function ColumnLayoutSelector({ position, onSelect, onClose }) {
  const ref = useRef(null)
  const [customCols, setCustomCols] = useState(2)
  const [customRows, setCustomRows] = useState(1)

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('mousedown', handleClick)
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('mousedown', handleClick)
      window.removeEventListener('keydown', handleKey)
    }
  }, [])

  const handleCustomApply = () => {
    const cols = Math.max(1, Math.min(12, customCols))
    const layout = {
      id: `custom-${cols}`,
      label: `${cols} Columns`,
      columns: Array.from({ length: cols }, () => ({ flex: 1 })),
      preview: Array.from({ length: cols }, () => Math.floor(100 / cols)),
      customRows: Math.max(1, Math.min(6, customRows)),
    }
    onSelect(layout)
    onClose()
  }

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        top: position?.y || '50%',
        left: position?.x || '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 9999,
        maxHeight: '90vh',
        overflowY: 'auto',
      }}
      className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-4 w-80">

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-white text-xs font-medium">Column Layout Select Karo</p>
        <button onClick={onClose} className="text-gray-500 hover:text-white text-xs">✕</button>
      </div>

      {/* Preset Layouts */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {layouts.map(layout => (
          <button
            key={layout.id}
            onClick={() => { onSelect(layout); onClose() }}
            className="bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-purple-500 rounded-xl p-3 flex flex-col items-center gap-2 transition-all group">
            <div className="flex gap-1 w-full h-7">
              {layout.preview.map((width, i) => (
                <div
                  key={i}
                  style={{ flex: layout.columns[i].flex }}
                  className="bg-gray-600 group-hover:bg-purple-600 rounded transition-all h-full"
                />
              ))}
            </div>
            <span className="text-xs text-gray-400 group-hover:text-white">{layout.label}</span>
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 my-3" />

      {/* Custom Columns + Rows */}
      <p className="text-gray-400 text-xs font-medium mb-3">Custom Layout</p>

      <div className="grid grid-cols-2 gap-3 mb-3">

        {/* Columns */}
        <div>
          <p className="text-gray-500 text-xs mb-1">Columns</p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCustomCols(c => Math.max(1, c - 1))}
              className="w-7 h-7 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white text-xs">−</button>
            <input
              type="number"
              min={1} max={12}
              value={customCols}
              onChange={e => setCustomCols(Math.max(1, Math.min(12, parseInt(e.target.value) || 1)))}
              className="w-10 bg-gray-800 border border-gray-600 text-white text-xs rounded p-1 text-center focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={() => setCustomCols(c => Math.min(12, c + 1))}
              className="w-7 h-7 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white text-xs">+</button>
          </div>
        </div>

        {/* Rows */}
        <div>
          <p className="text-gray-500 text-xs mb-1">Rows</p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCustomRows(r => Math.max(1, r - 1))}
              className="w-7 h-7 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white text-xs">−</button>
            <input
              type="number"
              min={1} max={6}
              value={customRows}
              onChange={e => setCustomRows(Math.max(1, Math.min(6, parseInt(e.target.value) || 1)))}
              className="w-10 bg-gray-800 border border-gray-600 text-white text-xs rounded p-1 text-center focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={() => setCustomRows(r => Math.min(6, r + 1))}
              className="w-7 h-7 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded text-white text-xs">+</button>
          </div>
        </div>

      </div>

      {/* Custom Preview */}
      <div className="bg-gray-800 rounded-lg p-2 mb-3">
        {Array.from({ length: customRows }, (_, ri) => (
          <div key={ri} className="flex gap-1 mb-1 last:mb-0">
            {Array.from({ length: customCols }, (_, ci) => (
              <div key={ci} style={{ flex: 1 }} className="bg-purple-600 rounded h-5" />
            ))}
          </div>
        ))}
      </div>

      {/* Apply Button */}
      <button
        onClick={handleCustomApply}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium py-2 rounded-lg transition-all">
        Apply Custom Layout
      </button>

    </div>
  )
}