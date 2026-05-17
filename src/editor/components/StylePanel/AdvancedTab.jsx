import Accordion from './Accordion'
import { pxToNum, numToPx } from '../../utils/styleUtils'

function SpacingBox({ label, values, onChange }) {
  const sides = ['Top', 'Right', 'Bottom', 'Left']
  return (
    <div>
      <label className="text-gray-500 text-xs mb-2 block">{label}</label>
      <div className="grid grid-cols-2 gap-2">
        {sides.map(side => {
          const key = `${label.toLowerCase()}${side}`
          return (
            <div key={side}>
              <p className="text-gray-600 text-xs mb-1">{side}</p>
              <input
                type="number"
                value={pxToNum(values[key]) || 0}
                onChange={e => onChange(key, numToPx(e.target.value))}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500 text-center"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function AdvancedTab({ element, styles, onChange, onPropChange }) {
  return (
    <div>

      {/* Layout */}
      <Accordion title="Layout" defaultOpen>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-gray-500 text-xs mb-1 block">Width</label>
              <input type="text"
                value={styles.width || '100%'}
                onChange={e => onChange('width', e.target.value)}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="text-gray-500 text-xs mb-1 block">Height</label>
              <input type="text"
                value={styles.height || 'auto'}
                onChange={e => onChange('height', e.target.value)}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Min Height</label>
            <input type="text"
              value={styles.minHeight || ''}
              onChange={e => onChange('minHeight', e.target.value)}
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Overflow</label>
            <select value={styles.overflow || 'visible'}
              onChange={e => onChange('overflow', e.target.value)}
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
              <option value="visible">Visible</option>
              <option value="hidden">Hidden</option>
              <option value="auto">Auto</option>
              <option value="scroll">Scroll</option>
            </select>
          </div>
        </div>
      </Accordion>

      {/* Spacing */}
      <Accordion title="Spacing" defaultOpen>
        <div className="space-y-4">
          <SpacingBox label="Padding" values={styles} onChange={onChange} />
          <SpacingBox label="Margin" values={styles} onChange={onChange} />
        </div>
      </Accordion>

      {/* Motion / Transform */}
      <Accordion title="Transform">
        <div className="space-y-3">
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Rotate (deg)</label>
            <input type="number"
              value={styles._rotate || 0}
              onChange={e => {
                onChange('_rotate', e.target.value)
                onChange('transform', `rotate(${e.target.value}deg)`)
              }}
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Scale</label>
            <input type="number" step="0.1" min="0"
              value={styles._scale || 1}
              onChange={e => {
                onChange('_scale', e.target.value)
                onChange('transform', `scale(${e.target.value})`)
              }}
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>
      </Accordion>

      {/* Responsive */}
      <Accordion title="Responsive">
        <div className="space-y-3">
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Hide On</label>
            <div className="flex gap-2">
              {['desktop', 'tablet', 'mobile'].map(d => (
                <button key={d}
                  onClick={() => onPropChange(`hideOn_${d}`, !element.props?.[`hideOn_${d}`])}
                  className={`flex-1 py-1.5 rounded-lg text-xs capitalize transition-all ${
                    element.props?.[`hideOn_${d}`]
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-800 text-gray-400 border border-gray-700'
                  }`}>
                  {d === 'desktop' ? '💻' : d === 'tablet' ? '📟' : '📱'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Accordion>

      {/* Attributes */}
      <Accordion title="Attributes">
        <div className="space-y-3">
          <div>
            <label className="text-gray-500 text-xs mb-1 block">CSS ID</label>
            <input type="text"
              value={element.props?.cssId || ''}
              onChange={e => onPropChange('cssId', e.target.value)}
              placeholder="my-element"
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="text-gray-500 text-xs mb-1 block">CSS Classes</label>
            <input type="text"
              value={element.props?.cssClass || ''}
              onChange={e => onPropChange('cssClass', e.target.value)}
              placeholder="class1 class2"
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>
      </Accordion>

      {/* Custom CSS */}
      <Accordion title="Custom CSS">
        <div>
          <label className="text-gray-500 text-xs mb-1 block">CSS (selector ke bina)</label>
          <textarea
            value={element.props?.customCss || ''}
            onChange={e => onPropChange('customCss', e.target.value)}
            placeholder="color: red;&#10;font-size: 16px;"
            rows={5}
            className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500 font-mono resize-none"
          />
        </div>
      </Accordion>

    </div>
  )
}