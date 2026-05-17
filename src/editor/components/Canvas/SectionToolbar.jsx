import { useState } from 'react'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'
import { actions } from '../../store/editorStore'
import ColumnLayoutSelector from './ColumnLayoutSelector'

export default function SectionToolbar({
  elementId,
  index,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragEnd,
  onCopy,
  onPaste,
  onCopyStyle,
  onPasteStyle,
}) {
  const { duplicateElement, deleteElement } = useEditorActions()
  const { state, dispatch } = useEditor()
  const [showMore, setShowMore] = useState(false)
  const [showLayoutSelector, setShowLayoutSelector] = useState(false)
  const [layoutPos, setLayoutPos] = useState(null)

  const handleAddClick = (e) => {
    e.stopPropagation()
    setLayoutPos({ x: e.clientX, y: e.clientY })
    setShowLayoutSelector(true)
  }

  const handleLayoutSelect = (layout) => {
    dispatch({
      type: actions.ADD_ELEMENT,
      elementType: 'section',
      parentId: null,
      atIndex: index + 1,
      columnLayout: layout,
    })
    setShowLayoutSelector(false)
  }

  return (
    <>
      <div
        className="absolute z-50 flex items-center gap-0.5 bg-purple-600 rounded-t-lg px-1 py-0.5 shadow-lg"
        style={{ top: '-28px', left: '50%', transform: 'translateX(-50%)' }}>

        {/* Drag Handle */}
        <div
          draggable
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          className="px-2 py-1 text-white cursor-grab active:cursor-grabbing hover:bg-purple-700 rounded text-xs"
          title="Drag to reorder">
          ⠿
        </div>

        <div className="w-px h-4 bg-purple-400 mx-0.5" />

        <button onClick={e => { e.stopPropagation(); onMoveUp() }}
          className="px-2 py-1 text-white hover:bg-purple-700 rounded text-xs"
          title="Move Up">↑</button>

        <button onClick={e => { e.stopPropagation(); onMoveDown() }}
          className="px-2 py-1 text-white hover:bg-purple-700 rounded text-xs"
          title="Move Down">↓</button>

        <div className="w-px h-4 bg-purple-400 mx-0.5" />

        {/* + Add — Layout Selector */}
        <button
          onClick={handleAddClick}
          className="px-2 py-1 text-white hover:bg-purple-700 rounded text-xs"
          title="Add Section Below">+ Add</button>

        <div className="w-px h-4 bg-purple-400 mx-0.5" />

        <button onClick={e => { e.stopPropagation(); duplicateElement(elementId) }}
          className="px-2 py-1 text-white hover:bg-purple-700 rounded text-xs"
          title="Duplicate">⧉</button>

        <div className="w-px h-4 bg-purple-400 mx-0.5" />

        {/* More */}
        <div className="relative">
          <button
            onClick={e => { e.stopPropagation(); setShowMore(v => !v) }}
            className="px-2 py-1 text-white hover:bg-purple-700 rounded text-xs"
            title="More">•••</button>

          {showMore && (
            <div className="absolute top-7 right-0 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl py-1.5 w-40 z-50">
              <button
                onClick={e => { e.stopPropagation(); onCopy(); setShowMore(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 hover:text-white">
                <span>📋</span> Copy
                <span className="ml-auto text-gray-600">Ctrl+C</span>
              </button>
              <button
                onClick={e => { e.stopPropagation(); onPaste(); setShowMore(false) }}
                disabled={!state.clipboard}
                className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-800 ${
                  state.clipboard ? 'text-gray-300 hover:text-white' : 'text-gray-600 cursor-not-allowed'
                }`}>
                <span>📌</span> Paste Below
                <span className="ml-auto text-gray-600">Ctrl+V</span>
              </button>
              {/* Copy Style */}
                <button
                  onClick={e => { e.stopPropagation(); onCopyStyle(); setShowMore(false) }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-300 hover:bg-gray-800 hover:text-white">
                  <span>🎨</span> Copy Style
                </button>

                {/* Paste Style */}
                <button
                  onClick={e => { e.stopPropagation(); onPasteStyle(); setShowMore(false) }}
                  disabled={!state.styleClipboard}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-gray-800 ${
                    state.styleClipboard ? 'text-gray-300 hover:text-white' : 'text-gray-600 cursor-not-allowed'
                  }`}>
                  <span>🖌️</span> Paste Style
                </button>

              <div className="border-t border-gray-800 my-1" />
              <button
                onClick={e => { e.stopPropagation(); deleteElement(elementId); setShowMore(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-gray-800 hover:text-red-300">
                <span>🗑</span> Delete
                <span className="ml-auto text-gray-600">Del</span>
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Layout Selector */}
      {showLayoutSelector && (
        <ColumnLayoutSelector
          position={layoutPos}
          onSelect={handleLayoutSelect}
          onClose={() => setShowLayoutSelector(false)}
        />
      )}
    </>
  )
}