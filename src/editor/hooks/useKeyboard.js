import { useEffect } from 'react'
import { useEditorActions } from './useEditorActions'
import { useEditor } from '../store/editorContext'

export function useKeyboard() {
  const { state } = useEditor()
  const {
    deleteElement,
    duplicateElement,
    copyElement,
    pasteElement,
    undo,
    redo,
  } = useEditorActions()

  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInput = ['INPUT', 'TEXTAREA'].includes(e.target.tagName)
      const isEditable = e.target.contentEditable === 'true'

      // Agar input ya editable mein ho — kuch mat karo
      if (isInput || isEditable) return

      const ctrl = e.ctrlKey || e.metaKey

      // Delete key — sirf Delete key se delete hoga, Backspace se NAHI
      if (e.key === 'Delete') {
        if (state.selectedId) {
          e.preventDefault()
          deleteElement(state.selectedId)
        }
      }

      if (ctrl && e.key === 'z') {
        e.preventDefault()
        undo()
      }

      if (ctrl && e.key === 'y') {
        e.preventDefault()
        redo()
      }

      if (ctrl && e.key === 'c') {
        if (state.selectedId) copyElement(state.selectedId)
      }

      if (ctrl && e.key === 'v') {
        pasteElement()
      }

      if (ctrl && e.key === 'd') {
        e.preventDefault()
        if (state.selectedId) duplicateElement(state.selectedId)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [state.selectedId])
}