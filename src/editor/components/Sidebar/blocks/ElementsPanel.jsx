import { useDragContext } from '../../../store/dragContext'

const elementGroups = [
  {
    category: 'Layout',
    items: [
      { type: 'section', label: 'Section', icon: '⬛' },
      { type: 'row', label: 'Row', icon: '➖' },
      { type: 'column', label: 'Column', icon: '▦' },
    ]
  },
  {
    category: 'Basic',
    items: [
      { type: 'heading', label: 'Heading', icon: 'H' },
      { type: 'text', label: 'Text', icon: '¶' },
      { type: 'button', label: 'Button', icon: '⬜' },
      { type: 'image', label: 'Image', icon: '🖼️' },
      { type: 'video', label: 'Video', icon: '▶️' },
    ]
  },
  {
    category: 'Extras',
    items: [
      { type: 'spacer', label: 'Spacer', icon: '↕️' },
      { type: 'divider', label: 'Divider', icon: '─' },
    ]
  }
]

export default function ElementsPanel() {
  const { setDragType } = useDragContext()

  return (
    <div className="p-3">
      <input
        type="text"
        placeholder="Search elements..."
        className="w-full bg-gray-900 border border-gray-700 text-white text-xs rounded-lg px-3 py-2 mb-4 focus:outline-none focus:border-purple-500 placeholder-gray-600"
      />

      {elementGroups.map(group => (
        <div key={group.category} className="mb-5">
          <p className="text-gray-500 text-xs font-medium uppercase tracking-widest mb-2">
            {group.category}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {group.items.map(item => (
              <div
                key={item.type}
                draggable
                onDragStart={e => {
                  e.dataTransfer.effectAllowed = 'copy'
                  setDragType(item.type)
                }}
                onDragEnd={() => setDragType(null)}
                className="bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-purple-500 rounded-lg p-3 flex flex-col items-center gap-1.5 cursor-grab active:cursor-grabbing transition-all group select-none">
                <span className="text-xl">{item.icon}</span>
                <span className="text-xs text-gray-400 group-hover:text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}