import { useState } from 'react'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'
import { useDragContext } from '../../store/dragContext'
import { actions } from '../../store/editorStore'
import RecursiveRenderer from './RecursiveRenderer'
import ColumnLayoutSelector from './ColumnLayoutSelector'

const deviceWidths = {
  desktop: '100%',
  tablet: '768px',
  mobile: '375px',
}

// ── Drop Zone between sections ────────────────────────────
function RootDropZone({ index, onSectionDrop }) {
  const { dragType, draggingId } = useDragContext()
  const { state, dispatch } = useEditor()
  const { addElement } = useEditorActions()
  const [over, setOver] = useState(false)

  const isNewElement = !!dragType && !draggingId
  const isReorder = !!draggingId

  const handleDrop = (e) => {
    e.preventDefault()
    setOver(false)

    if (isReorder && draggingId) {
      const currentPage = state.pages.find(p => p.id === state.activePage)
      const elements = currentPage?.elements || []
      const fromIndex = elements.findIndex(el => el.id === draggingId)
      if (fromIndex === -1) return
      const newElements = [...elements]
      const [moved] = newElements.splice(fromIndex, 1)
      const adjustedIndex = fromIndex < index ? index - 1 : index
      newElements.splice(adjustedIndex, 0, moved)
      const pages = state.pages.map(p =>
        p.id === state.activePage ? { ...p, elements: newElements } : p
      )
      dispatch({ type: 'SET_PAGES', pages })
      return
    }

    if (dragType === 'section') {
      onSectionDrop(index, e)
      return
    }

    // Any other element — add directly
    if (dragType) {
      addElement(dragType, null, index)
    }
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
      className={`transition-all duration-150 rounded-lg ${
        over && (isNewElement || isReorder)
          ? 'h-16 bg-purple-50 border-2 border-dashed border-purple-400 mx-4 my-2'
          : 'h-3'
      }`}
    />
  )
}

// ── Persistent Bottom Drop Area ───────────────────────────
function BottomDropArea({ onPlusClick, onSectionDrop, totalElements }) {
  const { dragType } = useDragContext()
  const { addElement } = useEditorActions()
  const [over, setOver] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setOver(false)
    if (!dragType) return
    if (dragType === 'section') {
      onSectionDrop(totalElements, e)
      return
    }
    addElement(dragType, null, totalElements)
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
      className={`flex flex-col items-center justify-center transition-all border-2 border-dashed rounded-lg mx-4 my-4 py-10 ${
        over
          ? 'border-purple-400 bg-purple-50'
          : 'border-gray-200 bg-gray-50'
      }`}>

      {/* Plus Button */}
      <button
        onClick={onPlusClick}
        className="w-12 h-12 rounded-full border-2 border-dashed border-gray-300 hover:border-purple-500 flex items-center justify-center text-gray-400 hover:text-purple-500 text-2xl transition-all mb-3 hover:bg-purple-50">
        +
      </button>

      <p className="text-gray-400 text-sm font-medium">Drag widget here</p>
      <p className="text-gray-300 text-xs mt-1">
        Ya + click karke layout choose karo
      </p>

    </div>
  )
}

// ── Main Canvas ───────────────────────────────────────────
export default function Canvas() {
  const { state, dispatch } = useEditor()
  const { selectElement } = useEditorActions()
  const [layoutSelector, setLayoutSelector] = useState(null)

  const currentPage = state.pages.find(p => p.id === state.activePage)
  const elements = currentPage?.elements || []

  const handleSectionDrop = (index, e) => {
    setLayoutSelector({
      index,
      x: e?.clientX || window.innerWidth / 2,
      y: e?.clientY || window.innerHeight / 2,
    })
  }

  const handlePlusClick = () => {
    setLayoutSelector({
      index: elements.length,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    })
  }

  const handleLayoutSelect = (layout) => {
    if (!layoutSelector) return
    dispatch({
      type: actions.ADD_ELEMENT,
      elementType: 'section',
      parentId: null,
      atIndex: layoutSelector.index,
      columnLayout: layout,
    })
    setLayoutSelector(null)
  }

  const handleReorder = (fromIndex, toIndex) => {
    const newElements = [...elements]
    const [moved] = newElements.splice(fromIndex, 1)
    newElements.splice(toIndex, 0, moved)
    const pages = state.pages.map(p =>
      p.id === state.activePage ? { ...p, elements: newElements } : p
    )
    dispatch({ type: 'SET_PAGES', pages })
  }

  return (
    <div className="flex-1 bg-gray-200 overflow-auto flex justify-center py-6 px-4">
      <div
        style={{ width: deviceWidths[state.device] }}
        className="transition-all duration-300 min-h-full">

        <div
          className="bg-white min-h-screen shadow-xl rounded-lg overflow-visible relative"
          onClick={() => selectElement(null)}>

          {/* Sections */}
          {elements.length > 0 && (
            <>
              <RootDropZone index={0} onSectionDrop={handleSectionDrop} />
              {elements.map((el, index) => (
                <div key={el.id}>
                  <RecursiveRenderer
                    element={el}
                    index={index}
                    parentId={null}
                    parentType="root"
                    siblings={elements}
                    onReorder={handleReorder}
                  />
                  <RootDropZone index={index + 1} onSectionDrop={handleSectionDrop} />
                </div>
              ))}
            </>
          )}

          {/* Always visible bottom drop area */}
          <BottomDropArea
            onPlusClick={handlePlusClick}
            onSectionDrop={handleSectionDrop}
            totalElements={elements.length}
          />

        </div>
      </div>

      {/* Column Layout Selector Modal */}
      {layoutSelector && (
        <ColumnLayoutSelector
          position={{ x: layoutSelector.x, y: layoutSelector.y }}
          onSelect={handleLayoutSelect}
          onClose={() => setLayoutSelector(null)}
        />
      )}

    </div>
  )
}