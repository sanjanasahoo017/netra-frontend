import { useEffect, useRef } from 'react'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'
import { actions } from '../../store/editorStore'

const menuItems = [
  { label: 'Select', icon: '👆', action: 'select' },
  { label: 'Duplicate', icon: '⧉', action: 'duplicate', shortcut: 'Ctrl+D' },
  { type: 'divider' },
  { label: 'Copy', icon: '📋', action: 'copy', shortcut: 'Ctrl+C' },
  { label: 'Paste Below', icon: '📌', action: 'paste', shortcut: 'Ctrl+V' },
  { type: 'divider' },
  { label: 'Copy Style', icon: '🎨', action: 'copyStyle' },
  { label: 'Paste Style', icon: '🖌️', action: 'pasteStyle' },
  { type: 'divider' },
  { label: 'Move Up', icon: '⬆', action: 'moveUp' },
  { label: 'Move Down', icon: '⬇', action: 'moveDown' },
  { type: 'divider' },
  { label: 'Delete', icon: '🗑', action: 'delete', shortcut: 'Del', danger: true },
]

export default function ContextMenu({ menu, onClose }) {
  const menuRef = useRef(null)
  const { state, dispatch } = useEditor()
  const {
    selectElement,
    duplicateElement,
    deleteElement,
  } = useEditorActions()

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) onClose()
    }
    window.addEventListener('mousedown', handleClick)
    return () => window.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  const handleAction = (action) => {
    if (!menu?.elementId) return

    switch (action) {
      case 'select':
        selectElement(menu.elementId)
        break

      case 'duplicate':
        duplicateElement(menu.elementId)
        break

      case 'copy':
        dispatch({ type: actions.COPY_ELEMENT, id: menu.elementId })
        break

      case 'paste':
        if (!state.clipboard) break
        dispatch({
          type: actions.PASTE_ELEMENT,
          afterIndex: menu.elementIndex ?? 0
        })
        break

      case 'delete':
        deleteElement(menu.elementId)
        break

      case 'copyStyle':
        dispatch({ type: actions.COPY_STYLE, id: menu.elementId })
        break

      case 'pasteStyle':
        if (!state.styleClipboard) break
        dispatch({ type: actions.PASTE_STYLE, id: menu.elementId })
        break

      default:
        break
    }
    onClose()
  }

  if (!menu) return null

  const x = Math.min(menu.x, window.innerWidth - 200)
  const y = Math.min(menu.y, window.innerHeight - 320)

  return (
    <div
      ref={menuRef}
      style={{ top: y, left: x }}
      className="fixed z-[999] bg-gray-900 border border-gray-700 rounded-xl shadow-2xl py-1.5 w-52">

      {/* Header */}
      <div className="px-3 py-1.5 mb-1 border-b border-gray-800">
        <p className="text-xs text-gray-500 capitalize">
          {menu.elementType || 'Element'}
        </p>
      </div>

      {/* Items */}
      {menuItems.map((item, i) => {
        if (item.type === 'divider') {
          return <div key={i} className="border-t border-gray-800 my-1" />
        }

        const isPaste = item.action === 'paste'
        const isPasteStyle = item.action === 'pasteStyle'
        const isDisabled = (isPaste && !state.clipboard) || (isPasteStyle && !state.styleClipboard)
        return (
          <button
            key={item.action}
            onClick={() => !isDisabled && handleAction(item.action)}
            className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-all ${
              isDisabled
                ? 'text-gray-600 cursor-not-allowed'
                : item.danger
                ? 'text-red-400 hover:bg-gray-800 hover:text-red-300'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}>
            <div className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
            {item.shortcut && (
              <span className="text-gray-600 text-xs">{item.shortcut}</span>
            )}
          </button>
        )
      })}

    </div>
  )
}