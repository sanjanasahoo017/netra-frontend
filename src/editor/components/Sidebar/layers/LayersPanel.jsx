import { useEditor } from '../../../store/editorContext'
import { useEditorActions } from '../../../hooks/useEditorActions'

const elementIcons = {
  section: '⬛',
  row: '➖',
  column: '▦',
  heading: 'H',
  text: '¶',
  button: '⬜',
  image: '🖼️',
  video: '▶️',
  spacer: '↕️',
  divider: '─',
}

function LayerItem({ el, depth = 0 }) {
  const { state } = useEditor()
  const { selectElement, deleteElement, duplicateElement } = useEditorActions()

  const isSelected = state.selectedId === el.id
  const isHovered = state.hoveredId === el.id

  return (
    <div>
      {/* Item Row */}
      <div
        onClick={() => selectElement(el.id)}
        style={{ paddingLeft: `${(depth * 12) + 12}px` }}
        className={`flex items-center justify-between py-1.5 pr-2 cursor-pointer rounded-lg mb-0.5 group transition-all ${
          isSelected
            ? 'bg-purple-700 text-white'
            : isHovered
            ? 'bg-gray-800 text-gray-200'
            : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
        }`}>

        {/* Left — Icon + Label */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-sm">{elementIcons[el.type] || '📦'}</span>
          <span className="capitalize">{el.type}</span>
        </div>

        {/* Right — Actions (show on hover) */}
        <div className="hidden group-hover:flex items-center gap-1">
          <button
            onClick={e => { e.stopPropagation(); duplicateElement(el.id) }}
            className="text-gray-400 hover:text-white text-xs px-1"
            title="Duplicate">
            ⧉
          </button>
          <button
            onClick={e => { e.stopPropagation(); deleteElement(el.id) }}
            className="text-gray-400 hover:text-red-400 text-xs px-1"
            title="Delete">
            ✕
          </button>
        </div>

      </div>

      {/* Children */}
      {el.children?.length > 0 && (
        <div>
          {el.children.map(child => (
            <LayerItem key={child.id} el={child} depth={depth + 1} />
          ))}
        </div>
      )}

    </div>
  )
}

export default function LayersPanel() {
  const { state } = useEditor()

  const currentPage = state.pages.find(p => p.id === state.activePage)
  const elements = currentPage?.elements || []

  return (
    <div className="p-3">

      {/* Header */}
      <p className="text-gray-500 text-xs font-medium uppercase tracking-widest mb-3">
        Page Layers
      </p>

      {/* Empty State */}
      {elements.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-600 text-xs">Koi element nahi hai</p>
          <p className="text-gray-700 text-xs mt-1">Canvas pe elements drop karo</p>
        </div>
      )}

      {/* Layer Tree */}
      {elements.map(el => (
        <LayerItem key={el.id} el={el} depth={0} />
      ))}

    </div>
  )
}