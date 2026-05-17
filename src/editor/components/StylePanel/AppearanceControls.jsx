import { pxToNum, numToPx } from '../../utils/styleUtils'

export default function AppearanceControls({ styles, onChange }) {
  return (
    <div className="p-4 space-y-4">

      {/* Background Color */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Background</label>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={styles.backgroundColor || '#ffffff'}
            onChange={e => onChange('backgroundColor', e.target.value)}
            className="w-10 h-8 rounded cursor-pointer bg-gray-900 border border-gray-700"
          />
          <input
            type="text"
            value={styles.backgroundColor || '#ffffff'}
            onChange={e => onChange('backgroundColor', e.target.value)}
            className="flex-1 bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Border Radius */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Border Radius</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0} max={50}
            value={pxToNum(styles.borderRadius) || 0}
            onChange={e => onChange('borderRadius', numToPx(e.target.value))}
            className="flex-1 accent-purple-500"
          />
          <span className="text-white text-xs w-8 text-right">
            {pxToNum(styles.borderRadius) || 0}
          </span>
        </div>
      </div>

      {/* Border */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Border</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-gray-500 text-xs mb-1">Width</p>
            <input
              type="number"
              value={pxToNum(styles.borderWidth) || 0}
              onChange={e => onChange('borderWidth', numToPx(e.target.value))}
              className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <p className="text-gray-500 text-xs mb-1">Color</p>
            <input
              type="color"
              value={styles.borderColor || '#e5e7eb'}
              onChange={e => onChange('borderColor', e.target.value)}
              className="w-full h-8 rounded cursor-pointer bg-gray-900 border border-gray-700"
            />
          </div>
        </div>
        <div className="mt-2">
          <p className="text-gray-500 text-xs mb-1">Style</p>
          <select
            value={styles.borderStyle || 'solid'}
            onChange={e => onChange('borderStyle', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
            <option value="solid">Solid</option>
            <option value="dashed">Dashed</option>
            <option value="dotted">Dotted</option>
            <option value="none">None</option>
          </select>
        </div>
      </div>

      {/* Opacity */}
      <div>
        <label className="text-gray-400 text-xs mb-1.5 block">Opacity</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0} max={100}
            value={Math.round((styles.opacity ?? 1) * 100)}
            onChange={e => onChange('opacity', e.target.value / 100)}
            className="flex-1 accent-purple-500"
          />
          <span className="text-white text-xs w-8 text-right">
            {Math.round((styles.opacity ?? 1) * 100)}%
          </span>
        </div>
      </div>

    </div>
  )
}