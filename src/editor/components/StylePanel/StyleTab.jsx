import Accordion from './Accordion'
import { pxToNum, numToPx } from '../../utils/styleUtils'

export default function StyleTab({ element, styles, onChange }) {
  const isText = ['heading', 'text', 'button'].includes(element.type)
  const isLayout = ['section', 'row', 'column'].includes(element.type)

  return (
    <div>

      {/* Typography — text elements ke liye */}
      {isText && (
        <Accordion title="Typography" defaultOpen>
          <div className="space-y-3">

            <div>
              <label className="text-gray-500 text-xs mb-1 block">Font Size</label>
              <div className="flex items-center gap-2">
                <input
                  type="range" min={8} max={96}
                  value={pxToNum(styles.fontSize) || 16}
                  onChange={e => onChange('fontSize', numToPx(e.target.value))}
                  className="flex-1 accent-purple-500"
                />
                <span className="text-white text-xs w-8 text-right">{pxToNum(styles.fontSize) || 16}</span>
              </div>
            </div>

            <div>
              <label className="text-gray-500 text-xs mb-1 block">Font Weight</label>
              <select value={styles.fontWeight || 'normal'}
                onChange={e => onChange('fontWeight', e.target.value)}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
                <option value="300">Light</option>
                <option value="normal">Normal</option>
                <option value="500">Medium</option>
                <option value="600">Semi Bold</option>
                <option value="bold">Bold</option>
                <option value="800">Extra Bold</option>
              </select>
            </div>

            <div>
              <label className="text-gray-500 text-xs mb-1 block">Text Color</label>
              <div className="flex items-center gap-2">
                <input type="color"
                  value={styles.color || '#000000'}
                  onChange={e => onChange('color', e.target.value)}
                  className="w-10 h-8 rounded cursor-pointer bg-gray-800 border border-gray-700"
                />
                <input type="text"
                  value={styles.color || '#000000'}
                  onChange={e => onChange('color', e.target.value)}
                  className="flex-1 bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-500 text-xs mb-1 block">Text Align</label>
              <div className="flex gap-1">
                {['left','center','right','justify'].map(a => (
                  <button key={a}
                    onClick={() => onChange('textAlign', a)}
                    className={`flex-1 py-1.5 rounded-lg text-xs transition-all ${
                      styles.textAlign === a
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-800 text-gray-400 border border-gray-700 hover:text-white'
                    }`}>
                    {a === 'left' ? '⬅' : a === 'center' ? '↔' : a === 'right' ? '➡' : '☰'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-gray-500 text-xs mb-1 block">Line Height</label>
              <input type="number" step="0.1" min="1" max="3"
                value={styles.lineHeight || 1.6}
                onChange={e => onChange('lineHeight', e.target.value)}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-gray-500 text-xs mb-1 block">Letter Spacing</label>
              <input type="number" step="0.5"
                value={pxToNum(styles.letterSpacing) || 0}
                onChange={e => onChange('letterSpacing', numToPx(e.target.value))}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
            </div>

          </div>
        </Accordion>
      )}

      {/* Background */}
      <Accordion title="Background" defaultOpen={!isText}>
        <div className="space-y-3">
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Color</label>
            <div className="flex items-center gap-2">
              <input type="color"
                value={styles.backgroundColor || '#ffffff'}
                onChange={e => onChange('backgroundColor', e.target.value)}
                className="w-10 h-8 rounded cursor-pointer bg-gray-800 border border-gray-700"
              />
              <input type="text"
                value={styles.backgroundColor || '#ffffff'}
                onChange={e => onChange('backgroundColor', e.target.value)}
                className="flex-1 bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>
        </div>
      </Accordion>

      {/* Border */}
      <Accordion title="Border">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-gray-500 text-xs mb-1 block">Width</label>
              <input type="number"
                value={pxToNum(styles.borderWidth) || 0}
                onChange={e => onChange('borderWidth', numToPx(e.target.value))}
                className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="text-gray-500 text-xs mb-1 block">Color</label>
              <input type="color"
                value={styles.borderColor || '#e5e7eb'}
                onChange={e => onChange('borderColor', e.target.value)}
                className="w-full h-8 rounded cursor-pointer bg-gray-800 border border-gray-700"
              />
            </div>
          </div>
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Style</label>
            <select value={styles.borderStyle || 'solid'}
              onChange={e => onChange('borderStyle', e.target.value)}
              className="w-full bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
              <option value="dotted">Dotted</option>
              <option value="none">None</option>
            </select>
          </div>
          <div>
            <label className="text-gray-500 text-xs mb-1 block">Border Radius</label>
            <div className="flex items-center gap-2">
              <input type="range" min={0} max={50}
                value={pxToNum(styles.borderRadius) || 0}
                onChange={e => onChange('borderRadius', numToPx(e.target.value))}
                className="flex-1 accent-purple-500"
              />
              <span className="text-white text-xs w-8 text-right">{pxToNum(styles.borderRadius) || 0}</span>
            </div>
          </div>
        </div>
      </Accordion>

      {/* Button specific */}
      {element.type === 'button' && (
        <Accordion title="Button Style">
          <div className="space-y-3">
            <div>
              <label className="text-gray-500 text-xs mb-1 block">Background Color</label>
              <div className="flex items-center gap-2">
                <input type="color"
                  value={styles.backgroundColor || '#7C3AED'}
                  onChange={e => onChange('backgroundColor', e.target.value)}
                  className="w-10 h-8 rounded cursor-pointer bg-gray-800 border border-gray-700"
                />
                <input type="text"
                  value={styles.backgroundColor || '#7C3AED'}
                  onChange={e => onChange('backgroundColor', e.target.value)}
                  className="flex-1 bg-gray-800 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>
        </Accordion>
      )}

      {/* Opacity */}
      <Accordion title="Opacity">
        <div>
          <div className="flex items-center gap-2">
            <input type="range" min={0} max={100}
              value={Math.round((styles.opacity ?? 1) * 100)}
              onChange={e => onChange('opacity', e.target.value / 100)}
              className="flex-1 accent-purple-500"
            />
            <span className="text-white text-xs w-10 text-right">
              {Math.round((styles.opacity ?? 1) * 100)}%
            </span>
          </div>
        </div>
      </Accordion>

    </div>
  )
}