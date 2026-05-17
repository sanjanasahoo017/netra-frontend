import { useState } from 'react'
import { useDragContext } from '../../store/dragContext'
import { useEditorActions } from '../../hooks/useEditorActions'

export default function DropZone({ parentId, parentType, index }) {
  const { dragType } = useDragContext()
  const { addElement } = useEditorActions()
  const [over, setOver] = useState(false)

  const isValid = () => {
    if (!dragType) return false
    if (parentType === 'root') return dragType === 'section'
    if (parentType === 'section') return true
    if (parentType === 'row') return true
    if (parentType === 'column') return dragType !== 'section'
    return false
  }

  if (!dragType) return <div className="h-1" />

  return (
    <div
      onDragOver={e => { e.preventDefault(); e.stopPropagation(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={e => {
        e.preventDefault()
        e.stopPropagation()
        if (!isValid()) return
        addElement(dragType, parentId, index)
        setOver(false)
      }}
      className={`transition-all duration-150 rounded-lg ${
        over && isValid()
          ? 'h-12 bg-purple-100 border-2 border-dashed border-purple-400 mx-2 my-1'
          : 'h-2 mx-2'
      }`}
    />
  )
}