import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'

const devices = [
  { id: 'desktop', label: '💻', title: 'Desktop' },
  { id: 'tablet', label: '📟', title: 'Tablet' },
  { id: 'mobile', label: '📱', title: 'Mobile' },
]

export default function DeviceSwitcher() {
  const { state } = useEditor()
  const { setDevice } = useEditorActions()

  return (
    <div className="flex items-center gap-1 bg-gray-900 border border-gray-700 rounded-lg p-1">
      {devices.map(d => (
        <button
          key={d.id}
          onClick={() => setDevice(d.id)}
          title={d.title}
          className={`px-3 py-1.5 text-xs rounded-md transition-all ${
            state.device === d.id
              ? 'bg-gray-700 text-white'
              : 'text-gray-400 hover:text-white'
          }`}>
          {d.label} {d.title}
        </button>
      ))}
    </div>
  )
}