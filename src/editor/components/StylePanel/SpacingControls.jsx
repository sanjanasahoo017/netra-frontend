import { pxToNum, numToPx } from '../../utils/styleUtils'

function SpacingInput({ label, value, onChange }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <input
        type="number"
        value={pxToNum(value) || 0}
        onChange={e => onChange(numToPx(e.target.value))}
        className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500 text-center"
      />
      <span className="text-gray-600 text-xs">{label}</span>
    </div>
  )
}

export default function SpacingControls({ styles, onChange }) {
  return (
    <div className="p-4 space-y-5">

      {/* Padding */}
      <div>
        <label className="text-gray-400 text-xs mb-3 block font-medium">Padding</label>
        <div className="grid grid-cols-3 gap-2">
          <div />
          <SpacingInput label="Top" value={styles.paddingTop}
            onChange={v => onChange('paddingTop', v)} />
          <div />
          <SpacingInput label="Left" value={styles.paddingLeft}
            onChange={v => onChange('paddingLeft', v)} />
          <div className="flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gray-700 rounded" />
          </div>
          <SpacingInput label="Right" value={styles.paddingRight}
            onChange={v => onChange('paddingRight', v)} />
          <div />
          <SpacingInput label="Bottom" value={styles.paddingBottom}
            onChange={v => onChange('paddingBottom', v)} />
          <div />
        </div>
      </div>

      {/* Margin */}
      <div>
        <label className="text-gray-400 text-xs mb-3 block font-medium">Margin</label>
        <div className="grid grid-cols-3 gap-2">
          <div />
          <SpacingInput label="Top" value={styles.marginTop}
            onChange={v => onChange('marginTop', v)} />
          <div />
          <SpacingInput label="Left" value={styles.marginLeft}
            onChange={v => onChange('marginLeft', v)} />
          <div className="flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-dashed border-gray-700 rounded" />
          </div>
          <SpacingInput label="Right" value={styles.marginRight}
            onChange={v => onChange('marginRight', v)} />
          <div />
          <SpacingInput label="Bottom" value={styles.marginBottom}
            onChange={v => onChange('marginBottom', v)} />
          <div />
        </div>
      </div>

      {/* Width & Height */}
      <div>
        <label className="text-gray-400 text-xs mb-2 block font-medium">Size</label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-gray-500 text-xs mb-1">Width</p>
            <input
              type="text"
              value={styles.width || '100%'}
              onChange={e => onChange('width', e.target.value)}
              className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <p className="text-gray-500 text-xs mb-1">Height</p>
            <input
              type="text"
              value={styles.height || 'auto'}
              onChange={e => onChange('height', e.target.value)}
              className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>
      </div>

    </div>
  )
}