import { useDragContext } from '../store/dragContext'
import { useEditorActions } from './useEditorActions'

export function useDragDrop() {
  const { dragType, setDragType } = useDragContext()
  const { addElement } = useEditorActions()

  const onDragStart = (type) => {
    setDragType(type)
  }

  const onDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const onDrop = (e, parentId = null) => {
    e.preventDefault()
    e.stopPropagation()
    if (!dragType) return
    addElement(dragType, parentId)
    setDragType(null)
  }

  const onDragEnd = () => {
    setDragType(null)
  }

  return {
    dragType,
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd,
  }
}