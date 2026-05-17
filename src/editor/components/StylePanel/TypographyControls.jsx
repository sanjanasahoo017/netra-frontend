import { pxToNum, numToPx } from '../../utils/styleUtils'

export default function TypographyControls({ styles, onChange }) {
  return (
    <div className="p-4 space-y-4">

      {/* Font Size */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Font Size</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={8} max={96}
            value={pxToNum(styles.fontSize) || 16}
            onChange={e => onChange('fontSize', numToPx(e.target.value))}
            className="flex-1 accent-purple-500"
          />
          <span className="text-white text-xs w-8 text-right">
            {pxToNum(styles.fontSize) || 16}
          </span>
        </div>
      </div>

      {/* Font Weight */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Font Weight</label>
        <select
          value={styles.fontWeight || 'normal'}
          onChange={e => onChange('fontWeight', e.target.value)}
          className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
          <option value="300">Light</option>
          <option value="normal">Normal</option>
          <option value="500">Medium</option>
          <option value="600">Semi Bold</option>
          <option value="bold">Bold</option>
          <option value="800">Extra Bold</option>
        </select>
      </div>

      {/* Text Color */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Text Color</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={styles.color || '#000000'}
            onChange={e => onChange('color', e.target.value)}
            className="w-10 h-8 rounded cursor-pointer bg-gray-900 border border-gray-700"
          />
          <input
            type="text"
            value={styles.color || '#000000'}
            onChange={e => onChange('color', e.target.value)}
            className="flex-1 bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Text Align */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Text Align</label>
        <div className="flex gap-1">
          {['left', 'center', 'right', 'justify'].map(a => (
            <button
              key={a}
              onClick={() => onChange('textAlign', a)}
              className={`flex-1 py-1.5 rounded-lg text-xs transition-all capitalize ${
                styles.textAlign === a
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-900 text-gray-400 border border-gray-700 hover:text-white'
              }`}>
              {a === 'left' ? '⬅' : a === 'center' ? '↔' : a === 'right' ? '➡' : '☰'}
            </button>
          ))}
        </div>
      </div>

      {/* Line Height */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Line Height</label>
        <input
          type="number"
          step="0.1"
          min="1"
          max="3"
          value={styles.lineHeight || 1.6}
          onChange={e => onChange('lineHeight', e.target.value)}
          className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
        />
      </div>

      {/* Letter Spacing */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Letter Spacing</label>
        <input
          type="number"
          step="0.5"
          value={pxToNum(styles.letterSpacing) || 0}
          onChange={e => onChange('letterSpacing', numToPx(e.target.value))}
          className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
        />
      </div>

    </div>
  )
}