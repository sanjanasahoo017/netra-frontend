import { useEditor } from '../store/editorContext'
import { actions } from '../store/editorStore'

export function useEditorActions() {
  const { state, dispatch } = useEditor()

  const selectElement = (id) =>
    dispatch({ type: actions.SELECT, id })

  const hoverElement = (id) =>
    dispatch({ type: actions.HOVER, id })

  const addElement = (elementType, parentId = null, atIndex = null) =>
    dispatch({ type: actions.ADD_ELEMENT, elementType, parentId, atIndex })

  const updateElement = (id, element) =>
    dispatch({ type: actions.UPDATE_ELEMENT, id, element })

  const deleteElement = (id) =>
    dispatch({ type: actions.DELETE_ELEMENT, id })

  const duplicateElement = (id) =>
    dispatch({ type: actions.DUPLICATE_ELEMENT, id })

  const copyElement = (id) =>
    dispatch({ type: actions.COPY_ELEMENT, id })

  const pasteElement = () =>
    dispatch({ type: actions.PASTE_ELEMENT })

  const setDevice = (device) =>
    dispatch({ type: actions.SET_DEVICE, device })

  const undo = () => dispatch({ type: actions.UNDO })
  const redo = () => dispatch({ type: actions.REDO })

  return {
    selectElement,
    hoverElement,
    addElement,
    updateElement,
    deleteElement,
    duplicateElement,
    copyElement,
    pasteElement,
    setDevice,
    undo,
    redo,
  }
}