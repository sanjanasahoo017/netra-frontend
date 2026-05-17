import { useState } from 'react'
import { useDragContext } from '../../store/dragContext'
import { useEditorActions } from '../../hooks/useEditorActions'

export default function EmptyPlaceholder({ parentId, parentType }) {
  const { dragType } = useDragContext()
  const { addElement } = useEditorActions()
  const [over, setOver] = useState(false)

  const isValid = () => {
    if (!dragType) return false
    if (parentType === 'section') return true
    if (parentType === 'row') return true
    if (parentType === 'column') return !['section'].includes(dragType)
    return false
  }

  const labels = {
    section: 'Kuch bhi drag karo yahan',
    row: 'Kuch bhi drag karo yahan',
    column: 'Element drag karo yahan',
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); e.stopPropagation(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={e => {
        e.preventDefault()
        e.stopPropagation()
        if (!isValid()) return
        addElement(dragType, parentId, 0)
        setOver(false)
      }}
      className={`flex items-center justify-center rounded-lg border-2 border-dashed transition-all m-2 py-8 ${
        over && isValid()
          ? 'border-purple-400 bg-purple-50'
          : 'border-gray-200 bg-gray-50'
      }`}>
      <p className="text-xs text-gray-400">
        {labels[parentType] || 'Drop here'}
      </p>
    </div>
  )
}