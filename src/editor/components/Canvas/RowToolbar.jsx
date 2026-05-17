import { useState } from 'react'
import { useEditorActions } from '../../hooks/useEditorActions'
import { useEditor } from '../../store/editorContext'
import { actions } from '../../store/editorStore'

export default function RowToolbar({ elementId, onAddColumn }) {
  const { duplicateElement, deleteElement } = useEditorActions()
  const { state, dispatch } = useEditor()
  const [showMore, setShowMore] = useState(false)

  const handleCopyStyle = (e) => {
    e.stopPropagation()
    dispatch({ type: actions.COPY_STYLE, id: elementId })
    setShowMore(false)
  }

  const handlePasteStyle = (e) => {
    e.stopPropagation()
    dispatch({ type: actions.PASTE_STYLE, id: elementId })
    setShowMore(false)
  }

  return (
    <div
      className="absolute z-50 flex items-center gap-0.5 bg-blue-600 rounded-t-lg px-1 py-0.5 shadow-lg"
      style={{ top: '-26px', left: '50%', transform: 'translateX(-50%)' }}>

      {/* Add Column */}
      <button
        onClick={e => { e.stopPropagation(); onAddColumn() }}
        className="px-2 py-1 text-white hover:bg-blue-700 rounded text-xs"
        title="Add Column">+ Col</button>

      <div className="w-px h-4 bg-blue-400 mx-0.5" />

      {/* Duplicate */}
      <button
        onClick={e => { e.stopPropagation(); duplicateElement(elementId) }}
        className="px-2 py-1 text-white hover:bg-blue-700 rounded text-xs"
        title="Duplicate">⧉</button>

      <div className="w-px h-4 bg-blue-400 mx-0.5" />

      {/* More */}
      <div className="relative">
        <button
          onClick={e => { e.stopPropagation(); setShowMore(v => !v) }}
          className="px-2 py-1 text-white hover:bg-blue-700 rounded text-xs"
          title="More">•••</button>

        {showMore && (
          <div className="absolute top-7 right-0 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl py-1.5 w-44 z-50">

            <button
              onClick={handleCopyStyle}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 hover:text-white">
              <span>🎨</span> Copy Style
            </button>

            <button
              onClick={handlePasteStyle}
              disabled={!state.styleClipboard}
              className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-800 ${
                state.styleClipboard ? 'text-gray-300 hover:text-white' : 'text-gray-600 cursor-not-allowed'
              }`}>
              <span>🖌️</span> Paste Style
            </button>

            <div className="border-t border-gray-800 my-1" />

            <button
              onClick={e => { e.stopPropagation(); deleteElement(elementId) }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-gray-800 hover:text-red-300">
              <span>🗑</span> Delete
            </button>

          </div>
        )}
      </div>

    </div>
  )
}