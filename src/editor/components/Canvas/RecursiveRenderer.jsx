import { useState, useRef } from 'react'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'
import { useContextMenu } from '../../hooks/useContextMenu'
import { useDragContext } from '../../store/dragContext'
import { getResponsiveStyles } from '../../utils/styleUtils'
import { actions } from '../../store/editorStore'
import ContextMenu from '../ContextMenu/ContextMenu'
import DropZone from './DropZone'
import EmptyPlaceholder from './EmptyPlaceholder'
import SectionToolbar from './SectionToolbar'
import ElementToolbar from './ElementToolbar'
import ResizeHandle from './ResizeHandle'
import RowToolbar from './RowToolbar'

const borderColors = {
  section: '#7C3AED',
  row: '#2563EB',
  column: '#059669',
}

const typeLabels = {
  section: '📦 Section',
  row: '➖ Row',
  column: '▦ Column',
  heading: 'H Heading',
  text: '¶ Text',
  button: '⬜ Button',
  image: '🖼 Image',
  video: '▶ Video',
  spacer: '↕ Spacer',
  divider: '─ Divider',
}

export default function RecursiveRenderer({ element, index, parentId, parentType, siblings, onReorder }) {
  const { state, dispatch } = useEditor()
  const { selectElement, hoverElement, updateElement, addElement } = useEditorActions()
  const { menu, openMenu, closeMenu } = useContextMenu()
  const { setDraggingId } = useDragContext()
  const [isHovered, setIsHovered] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const editRef = useRef(null)

  const isSelected = state.selectedId === element.id
  const styles = getResponsiveStyles(element.styles, state.device)
  const borderColor = borderColors[element.type] || '#7C3AED'
  const isContainer = ['section', 'row', 'column'].includes(element.type)

  // ── Handlers ─────────────────────────────────────────────
  const handleClick = (e) => { e.stopPropagation(); selectElement(element.id) }

  const handleMouseEnter = (e) => { e.stopPropagation(); setIsHovered(true); hoverElement(element.id) }

  const handleMouseLeave = () => { setIsHovered(false); hoverElement(null) }

  const handleDoubleClick = (e) => {
    e.stopPropagation()
    if (['heading', 'text', 'button'].includes(element.type)) {
      setIsEditing(true)
      setTimeout(() => editRef.current?.focus(), 50)
    }
  }

  const handleBlur = () => setIsEditing(false)

  const handleContentChange = (e) => {
    updateElement(element.id, { ...element, props: { ...element.props, content: e.target.innerText } })
  }

  const handleSectionDragStart = (e) => {
    e.stopPropagation()
    setDraggingId(element.id)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', element.id)
  }

  const handleSectionDragEnd = () => setDraggingId(null)

  const handleCopy = () => dispatch({ type: actions.COPY_ELEMENT, id: element.id })

  const handlePaste = () => dispatch({ type: actions.PASTE_ELEMENT, afterIndex: index })

  const handleCopyStyle = () => {
    dispatch({ type: actions.COPY_STYLE, id: element.id })
  }

  const handlePasteStyle = () => {
    dispatch({ type: actions.PASTE_STYLE, id: element.id })
  }

  const handleAddSectionBelow = () => addElement('section', null, index + 1)

  const handleAddColumn = () => {
  const newColumn = {
    id: `column-${Date.now()}`,
    type: 'column',
    props: {},
    styles: {
      desktop: { flex: '1', padding: '12px', minHeight: '60px' },
      tablet: { width: '100%' },
      mobile: { width: '100%' },
    },
    children: [],
  }
  const updatedChildren = [...(element.children || []), newColumn]
  updateElement(element.id, { ...element, children: updatedChildren })
}

  const handleMoveUp = () => { if (onReorder && index > 0) onReorder(index, index - 1) }

  const handleMoveDown = () => { if (onReorder && siblings && index < siblings.length - 1) onReorder(index, index + 1) }

  // ── Wrapper Style ─────────────────────────────────────────
  const wrapperStyle = {
    position: 'relative',
    outline: isSelected
      ? `2px solid ${borderColor}`
      : isHovered
      ? `1px dashed ${borderColor}88`
      : 'none',
    outlineOffset: '1px',
    transition: 'outline 0.1s ease',
  }

  // ── Container Renderer ────────────────────────────────────
  const renderContainer = () => {
  const children = element.children || []

  const containerStyle = {
    ...styles,
    position: 'relative',
    ...(element.type === 'row' && {
      display: 'flex',
      flexDirection: 'row',
      width: '100%',
      alignItems: 'stretch',
      flexWrap: 'nowrap',
    }),
    minHeight: element.type === 'section' ? '80px'
             : element.type === 'row' ? '60px'
             : '50px',
  }

  return (
    <div
      style={containerStyle}
      data-row={element.type === 'row' ? 'true' : undefined}>

      {/* Resize Handle for Section bottom */}
      {element.type === 'section' && (isSelected || isHovered) && (
        <div
          onMouseDown={(e) => {
            e.preventDefault()
            e.stopPropagation()
            const startY = e.clientY
            const startH = parseInt(styles.minHeight) || 80
            const move = (e) => {
              const newH = Math.max(40, startH + e.clientY - startY)
              updateElement(element.id, {
                ...element,
                styles: {
                  ...element.styles,
                  desktop: { ...element.styles?.desktop, minHeight: `${newH}px` }
                }
              })
            }
            const up = () => {
              window.removeEventListener('mousemove', move)
              window.removeEventListener('mouseup', up)
            }
            window.addEventListener('mousemove', move)
            window.addEventListener('mouseup', up)
          }}
          style={{
            position: 'absolute',
            bottom: -4,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 40,
            height: 8,
            backgroundColor: '#7C3AED',
            borderRadius: 4,
            cursor: 'ns-resize',
            zIndex: 100,
          }}
        />
      )}

      {children.length === 0 && (
        <EmptyPlaceholder parentId={element.id} parentType={element.type} />
      )}

      {children.map((child, i) => (
        <div
          key={child.id}
          style={{
            flex: element.type === 'row'
              ? (child.styles?.desktop?.flex || '1')
              : undefined,
            position: 'relative',
            minWidth: 0,
          }}>

          {/* Column % Label */}
          {element.type === 'row' && (isSelected || isHovered) && (() => {
            const total = children.reduce((sum, s) =>
              sum + parseFloat(s.styles?.desktop?.flex || '1'), 0)
            const pct = Math.round((parseFloat(child.styles?.desktop?.flex || '1') / total) * 100)
            return (
              <div style={{
                position: 'absolute',
                top: 2,
                right: 2,
                backgroundColor: '#2563EB',
                color: 'white',
                fontSize: 9,
                padding: '1px 5px',
                borderRadius: 3,
                zIndex: 50,
                pointerEvents: 'none',
              }}>
                {pct}%
              </div>
            )
          })()}

          <DropZone parentId={element.id} parentType={element.type} index={i} />
          <RecursiveRenderer
            element={child}
            index={i}
            parentId={element.id}
            parentType={element.type}
            siblings={children}
          />

          {/* Column Resize Handle — not last column */}
          {element.type === 'row' && i < children.length - 1 && (isSelected || isHovered) && (
            <ResizeHandle element={child} siblings={children} />
          )}

        </div>
      ))}

      {children.length > 0 && (
        <DropZone parentId={element.id} parentType={element.type} index={children.length} />
      )}

    </div>
  )
}

  // ── Leaf Renderer ─────────────────────────────────────────
  const renderLeaf = () => {
    switch (element.type) {
      case 'heading':
        const Tag = element.props?.tag || 'h2'
        return (
          <Tag ref={editRef} contentEditable={isEditing} suppressContentEditableWarning
            onBlur={handleBlur} onInput={handleContentChange}
            style={styles} className="outline-none w-full">
            {element.props?.content || 'Heading'}
          </Tag>
        )
      case 'text':
        return (
          <p ref={editRef} contentEditable={isEditing} suppressContentEditableWarning
            onBlur={handleBlur} onInput={handleContentChange}
            style={styles} className="outline-none w-full">
            {element.props?.content || 'Text'}
          </p>
        )
      case 'button':
        return (
          <div style={{ paddingTop: '8px', paddingBottom: '8px' }}>
            <button ref={editRef} contentEditable={isEditing} suppressContentEditableWarning
              onBlur={handleBlur} onInput={handleContentChange} style={styles}>
              {element.props?.content || 'Click Me'}
            </button>
          </div>
        )
      case 'image':
        return <img src={element.props?.src || 'https://placehold.co/800x400'} alt={element.props?.alt || ''} style={styles} />
      case 'video':
        return <iframe src={element.props?.src} style={styles} title="video" frameBorder="0" allowFullScreen />
      case 'spacer':
        return <div style={styles} />
      case 'divider':
        return <hr style={{ ...styles, border: 'none', borderTop: styles.borderTop || '1px solid #E5E7EB' }} />
      default:
        return null
    }
  }

  const renderWithResize = (content) => {
  if (!isSelected && !isHovered) return content
  if (['spacer', 'divider', 'image', 'video'].includes(element.type)) {
    return (
      <div style={{ position: 'relative' }} className="group">
        {content}
        <ResizeHandle element={element} direction="bottom" />
      </div>
    )
  }
  return content
}

  return (
    <>
      <div
        style={wrapperStyle}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onContextMenu={e => openMenu(e, element.id, index)}>

        {/* Type Label */}
        {(isHovered || isSelected) && (
          <div className="absolute z-50 pointer-events-none" style={{ top: 0, left: 0 }}>
            <span className="text-white px-2 py-0.5"
              style={{ backgroundColor: borderColor, fontSize: '10px' }}>
              {typeLabels[element.type]}
            </span>
          </div>
        )}

        {/* Section Toolbar */}
        {(isHovered || isSelected) && element.type === 'section' && (
          <SectionToolbar
            elementId={element.id}
            index={index}
            onAddBelow={handleAddSectionBelow}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
            onDragStart={handleSectionDragStart}
            onDragEnd={handleSectionDragEnd}
            onCopy={handleCopy}
            onPaste={handlePaste}
            onCopyStyle={handleCopyStyle}
            onPasteStyle={handlePasteStyle}
          />
        )}

        {/* Row Toolbar */}
        {(isHovered || isSelected) && element.type === 'row' && (
          <RowToolbar
            elementId={element.id}
            onAddColumn={handleAddColumn}
          />
        )}

        {/* Element Toolbar */}
        {(isHovered || isSelected) && element.type !== 'section' && (
          <ElementToolbar elementId={element.id} />
        )}

        {/* {isContainer ? renderContainer() : renderLeaf()} */}
        {isContainer ? renderContainer() : renderWithResize(renderLeaf())}

      </div>

      {menu && (
        <ContextMenu
          menu={{ ...menu, elementType: element.type }}
          onClose={closeMenu}
        />
      )}
    </>
  )
}