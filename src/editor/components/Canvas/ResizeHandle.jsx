import { useState, useRef, useEffect } from 'react'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'

export default function ResizeHandle({ element, siblings }) {
  const { state } = useEditor()
  const { updateElement } = useEditorActions()
  const [isResizing, setIsResizing] = useState(false)
  const [showLabel, setShowLabel] = useState(false)
  const startX = useRef(0)
  const startFlex = useRef(0)
  const nextStartFlex = useRef(0)
  const containerWidth = useRef(0)

  const getCurrentFlex = () => parseFloat(element.styles?.desktop?.flex || '1')

  const getWidthPercent = () => {
    if (!siblings?.length) return 100
    const total = siblings.reduce((sum, s) => sum + parseFloat(s.styles?.desktop?.flex || '1'), 0)
    return Math.round((getCurrentFlex() / total) * 100)
  }

  const handleMouseDown = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsResizing(true)
    setShowLabel(true)
    startX.current = e.clientX
    startFlex.current = getCurrentFlex()

    const myIndex = siblings?.findIndex(s => s.id === element.id)
    const nextSibling = siblings?.[myIndex + 1]
    nextStartFlex.current = parseFloat(nextSibling?.styles?.desktop?.flex || '1')

    const parentEl = e.target.closest('[data-row]')
    containerWidth.current = parentEl?.offsetWidth || 800

    const handleMouseMove = (e) => {
      const diff = e.clientX - startX.current
      const totalFlex = startFlex.current + nextStartFlex.current
      const flexPerPx = totalFlex / containerWidth.current
      const newFlex = Math.max(0.1, startFlex.current + diff * flexPerPx)
      const newNextFlex = Math.max(0.1, totalFlex - newFlex)

      updateElement(element.id, {
        ...element,
        styles: {
          ...element.styles,
          desktop: { ...element.styles?.desktop, flex: newFlex.toFixed(3) }
        }
      })

      if (nextSibling) {
        updateElement(nextSibling.id, {
          ...nextSibling,
          styles: {
            ...nextSibling.styles,
            desktop: { ...nextSibling.styles?.desktop, flex: newNextFlex.toFixed(3) }
          }
        })
      }
    }

    const handleMouseUp = () => {
      setIsResizing(false)
      setTimeout(() => setShowLabel(false), 1000)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  return (
    <div
      style={{
        position: 'absolute',
        right: -4,
        top: 0,
        bottom: 0,
        width: 8,
        cursor: 'ew-resize',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onMouseDown={handleMouseDown}>

      {/* Handle Bar */}
      <div style={{
        width: 4,
        height: 40,
        backgroundColor: isResizing ? '#7C3AED' : '#A78BFA',
        borderRadius: 4,
        opacity: isResizing ? 1 : 0.6,
        transition: 'all 0.1s',
      }} />

      {/* Width % Label */}
      {(showLabel || isResizing) && (
        <div style={{
          position: 'absolute',
          top: -24,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#7C3AED',
          color: 'white',
          fontSize: 10,
          padding: '2px 6px',
          borderRadius: 4,
          whiteSpace: 'nowrap',
          zIndex: 200,
        }}>
          {getWidthPercent()}%
        </div>
      )}

    </div>
  )
}