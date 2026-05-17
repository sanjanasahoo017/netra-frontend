import { useEditorActions } from '../../hooks/useEditorActions'

export default function ElementToolbar({ elementId }) {
  const { duplicateElement, deleteElement } = useEditorActions()

  return (
    <div className="absolute top-0 right-0 z-50 flex items-center gap-0.5 bg-purple-600 rounded-bl-lg overflow-hidden shadow-lg">
      <button
        onClick={e => { e.stopPropagation(); duplicateElement(elementId) }}
        className="px-2 py-1 text-white hover:bg-purple-700 text-xs"
        title="Duplicate">⧉</button>
      <button
        onClick={e => { e.stopPropagation(); deleteElement(elementId) }}
        className="px-2 py-1 text-white hover:bg-red-500 text-xs"
        title="Delete">✕</button>
    </div>
  )
}