import { actions } from './editorStore'

// ── Helpers ──────────────────────────────────────────────
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj))
}

export function findById(elements, id) {
  for (const el of elements) {
    if (el.id === id) return el
    if (el.children?.length) {
      const found = findById(el.children, id)
      if (found) return found
    }
  }
  return null
}

export function deleteById(elements, id) {
  return elements
    .filter(el => el.id !== id)
    .map(el => ({ ...el, children: el.children ? deleteById(el.children, id) : undefined }))
}

export function updateById(elements, id, updater) {
  return elements.map(el => {
    if (el.id === id) return updater(el)
    if (el.children?.length) return { ...el, children: updateById(el.children, id, updater) }
    return el
  })
}

export function insertIntoParent(elements, parentId, newEl, atIndex = null) {
  if (!parentId) {
    if (atIndex !== null) {
      const arr = [...elements]
      arr.splice(atIndex, 0, newEl)
      return arr
    }
    return [...elements, newEl]
  }
  return elements.map(el => {
    if (el.id === parentId) {
      const children = [...(el.children || [])]
      if (atIndex !== null) children.splice(atIndex, 0, newEl)
      else children.push(newEl)
      return { ...el, children }
    }
    if (el.children?.length) return { ...el, children: insertIntoParent(el.children, parentId, newEl, atIndex) }
    return el
  })
}

function moveElement(elements, id, newParentId, atIndex) {
  const el = findById(elements, id)
  if (!el) return elements
  const withoutEl = deleteById(elements, id)
  return insertIntoParent(withoutEl, newParentId, el, atIndex)
}

function makeId(type) {
  return `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`
}

export function makeColumn() {
  return {
    id: makeId('column'),
    type: 'column',
    props: {},
    styles: {
      desktop: { flex: '1', padding: '12px', minHeight: '60px' },
      tablet: { width: '100%' },
      mobile: { width: '100%' },
    },
    children: [],
  }
}

export function makeRow(columns = 2) {
  return {
    id: makeId('row'),
    type: 'row',
    props: {},
    styles: {
      desktop: {
        display: 'flex',
        flexDirection: 'row',
        gap: '0px',
        width: '100%',
        alignItems: 'stretch',
        flexWrap: 'nowrap',
      },
      tablet: { flexWrap: 'wrap' },
      mobile: { flexDirection: 'column' },
    },
    children: Array.from({ length: columns }, makeColumn),
  }
}

export function makeSection(columnLayout = null) {
  const defaultColumns = columnLayout
    ? columnLayout.columns.map(col => ({
        id: makeId('column'),
        type: 'column',
        props: {},
        styles: {
          desktop: { flex: col.flex.toString(), padding: '12px', minHeight: '60px' },
          tablet: { width: '100%' },
          mobile: { width: '100%' },
        },
        children: [],
      }))
    : [makeColumn(), makeColumn()]

  const row = {
    id: makeId('row'),
    type: 'row',
    props: {},
    styles: {
      desktop: {
        display: 'flex',
        flexDirection: 'row',
        gap: '0px',
        width: '100%',
        alignItems: 'stretch',
        flexWrap: 'nowrap',
      },
      tablet: { flexWrap: 'wrap' },
      mobile: { flexDirection: 'column' },
    },
    children: defaultColumns,
  }

  return {
    id: makeId('section'),
    type: 'section',
    props: {},
    styles: {
      desktop: {
        width: '100%',
        paddingTop: '40px',
        paddingBottom: '40px',
        paddingLeft: '20px',
        paddingRight: '20px',
        backgroundColor: '#ffffff',
      },
      tablet: {},
      mobile: {},
    },
    children: [row],
  }
}

export function makeElement(type) {
  const base = {
    id: makeId(type),
    type,
    props: {},
    styles: { desktop: {}, tablet: {}, mobile: {} },
    children: undefined
  }
  switch (type) {
    case 'heading':
      return { ...base, id: makeId(type), props: { content: 'Heading', tag: 'h2' }, styles: { desktop: { fontSize: '32px', fontWeight: 'bold', color: '#111827', textAlign: 'left', paddingTop: '8px', paddingBottom: '8px' }, tablet: { fontSize: '26px' }, mobile: { fontSize: '22px' } } }
    case 'text':
      return { ...base, id: makeId(type), props: { content: 'Lorem ipsum dolor sit amet.' }, styles: { desktop: { fontSize: '16px', color: '#6B7280', lineHeight: '1.6', paddingTop: '8px', paddingBottom: '8px' }, tablet: {}, mobile: { fontSize: '14px' } } }
    case 'button':
      return { ...base, id: makeId(type), props: { content: 'Click Me', href: '#' }, styles: { desktop: { fontSize: '14px', fontWeight: '500', color: '#ffffff', backgroundColor: '#7C3AED', paddingTop: '10px', paddingBottom: '10px', paddingLeft: '24px', paddingRight: '24px', borderRadius: '8px', display: 'inline-block', cursor: 'pointer', border: 'none' }, tablet: {}, mobile: {} } }
    case 'image':
      return { ...base, id: makeId(type), props: { src: 'https://placehold.co/800x400', alt: 'Image' }, styles: { desktop: { width: '100%', height: 'auto', borderRadius: '0px' }, tablet: {}, mobile: {} } }
    case 'video':
      return { ...base, id: makeId(type), props: { src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }, styles: { desktop: { width: '100%', height: '300px' }, tablet: { height: '220px' }, mobile: { height: '180px' } } }
    case 'spacer':
      return { ...base, id: makeId(type), styles: { desktop: { height: '40px', width: '100%' }, tablet: {}, mobile: {} } }
    case 'divider':
      return { ...base, id: makeId(type), styles: { desktop: { width: '100%', borderTop: '1px solid #E5E7EB', marginTop: '16px', marginBottom: '16px' }, tablet: {}, mobile: {} } }
    default:
      return { ...base, id: makeId(type) }
  }
}

function getElements(state) {
  return state.pages.find(p => p.id === state.activePage)?.elements || []
}

function updatePages(state, newElements) {
  return state.pages.map(p => p.id === state.activePage ? { ...p, elements: newElements } : p)
}

function pushHistory(state) {
  return { history: [...state.history, getElements(state)], future: [] }
}

export function reducer(state, action) {
  const elements = getElements(state)

  switch (action.type) {

    case actions.SELECT:
      return { ...state, selectedId: action.id }

    case actions.HOVER:
      return { ...state, hoveredId: action.id }

   case actions.ADD_ELEMENT: {
    const { elementType, parentId, atIndex, columnLayout } = action

    // ── Layout elements ───────────────────────────────────
    if (elementType === 'section') { 
      // Prebuilt section — Library se
      if (action._prebuilt) {
        const newElements = insertIntoParent(elements, null, action._prebuilt, atIndex ?? null)
        return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: action._prebuilt.id }
      }

      let newEl = makeSection(columnLayout || null)
      if (columnLayout?.customRows && columnLayout.customRows > 1) {
        const extraRows = Array.from({ length: columnLayout.customRows - 1 }, () => ({
          id: makeId('row'),
          type: 'row',
          props: {},
          styles: { desktop: { display: 'flex', flexDirection: 'row', gap: '0px', width: '100%', alignItems: 'stretch', flexWrap: 'nowrap' }, tablet: { flexWrap: 'wrap' }, mobile: { flexDirection: 'column' } },
          children: columnLayout.columns.map(col => ({
            id: makeId('column'), type: 'column', props: {},
            styles: { desktop: { flex: col.flex.toString(), padding: '12px', minHeight: '60px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
            children: [],
          })),
        }))
        newEl = { ...newEl, children: [...newEl.children, ...extraRows] }
      }
      const newElements = insertIntoParent(elements, null, newEl, atIndex ?? null)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newEl.id }
    }

   if (elementType === 'row') {
      const newEl = makeRow(2)

      // Agar parent section hai — directly add karo
      if (parentId) {
        const newElements = insertIntoParent(elements, parentId, newEl, atIndex ?? null)
        return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newEl.id }
      }

      // Root pe drop — auto section banao
      const newSection = makeSection(null)
      newSection.children = [newEl]
      const newElements = insertIntoParent(elements, null, newSection, atIndex ?? null)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newEl.id }
    }

    if (elementType === 'column') {
      const newEl = makeColumn()

      // Agar parent row hai — directly add karo
      if (parentId) {
        const parentEl = findById(elements, parentId)
        if (parentEl?.type === 'row') {
          const newElements = insertIntoParent(elements, parentId, newEl, atIndex ?? null)
          return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newEl.id }
        }
      }

      // Parent section hai ya root — auto row banao
      const newRow = {
        id: makeId('row'),
        type: 'row',
        props: {},
        styles: {
          desktop: { display: 'flex', flexDirection: 'row', gap: '0px', width: '100%', alignItems: 'stretch', flexWrap: 'nowrap' },
          tablet: { flexWrap: 'wrap' },
          mobile: { flexDirection: 'column' },
        },
        children: [newEl],
      }

      if (parentId) {
        const newElements = insertIntoParent(elements, parentId, newRow, atIndex ?? null)
        return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newEl.id }
      }

      const newSection = makeSection(null)
      newSection.children = [newRow]
      const newElements = insertIntoParent(elements, null, newSection, atIndex ?? null)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newEl.id }
    }

    // ── Leaf element ──────────────────────────────────────
    const parentEl = parentId ? findById(elements, parentId) : null
    const parentType = parentEl?.type || 'root'
    const newLeaf = makeElement(elementType)

    // Column mein — directly add karo
    if (parentType === 'column') {
      const newElements = insertIntoParent(elements, parentId, newLeaf, atIndex ?? null)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newLeaf.id }
    }

    // Row mein — auto column banao
    if (parentType === 'row') {
      const newColumn = {
        id: makeId('column'), type: 'column', props: {},
        styles: { desktop: { flex: '1', padding: '12px', minHeight: '60px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
        children: [newLeaf],
      }
      const newElements = insertIntoParent(elements, parentId, newColumn, atIndex ?? null)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newLeaf.id }
    }

    // Section mein — auto row + column banao
    if (parentType === 'section') {
      const newColumn = {
        id: makeId('column'), type: 'column', props: {},
        styles: { desktop: { flex: '1', padding: '12px', minHeight: '60px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
        children: [newLeaf],
      }
      const newRow = {
        id: makeId('row'), type: 'row', props: {},
        styles: { desktop: { display: 'flex', flexDirection: 'row', gap: '0px', width: '100%', alignItems: 'stretch', flexWrap: 'nowrap' }, tablet: { flexWrap: 'wrap' }, mobile: { flexDirection: 'column' } },
        children: [newColumn],
      }
      const newElements = insertIntoParent(elements, parentId, newRow, atIndex ?? null)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newLeaf.id }
    }

    // Root pe — auto section + row + column banao
    const newColumn = {
      id: makeId('column'), type: 'column', props: {},
      styles: { desktop: { flex: '1', padding: '12px', minHeight: '60px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
      children: [newLeaf],
    }
    const newRow = {
      id: makeId('row'), type: 'row', props: {},
      styles: { desktop: { display: 'flex', flexDirection: 'row', gap: '0px', width: '100%', alignItems: 'stretch', flexWrap: 'nowrap' }, tablet: { flexWrap: 'wrap' }, mobile: { flexDirection: 'column' } },
      children: [newColumn],
    }
    const newSection = makeSection(null)
    newSection.children = [newRow]
    const newElements = insertIntoParent(elements, null, newSection, atIndex ?? null)
    return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: newLeaf.id }
  }
    case actions.UPDATE_ELEMENT: {
      const newElements = updateById(elements, action.id, () => action.element)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements) }
    }

    case actions.DELETE_ELEMENT: {
      const newElements = deleteById(elements, action.id)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: null }
    }

    case actions.DUPLICATE_ELEMENT: {
      const el = findById(elements, action.id)
      if (!el) return state
      const clone = deepClone(el)
      clone.id = makeId(clone.type)
      const rootIndex = elements.findIndex(e => e.id === action.id)
      if (rootIndex !== -1) {
        const newElements = [...elements]
        newElements.splice(rootIndex + 1, 0, clone)
        return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: clone.id }
      } else {
        return { ...state, ...pushHistory(state), pages: updatePages(state, [...elements, clone]), selectedId: clone.id }
      }
    }

    case actions.MOVE_ELEMENT: {
      const newElements = moveElement(elements, action.id, action.newParentId, action.atIndex)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements) }
    }

    case actions.COPY_ELEMENT: {
      const el = findById(elements, action.id)
      return { ...state, clipboard: deepClone(el) }
    }

    case actions.PASTE_ELEMENT: {
      if (!state.clipboard) return state
      const pasted = deepClone(state.clipboard)
      pasted.id = makeId(pasted.type)
      const targetIndex = action.afterIndex ?? elements.length
      const newElements = [...elements]
      newElements.splice(targetIndex + 1, 0, pasted)
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements), selectedId: pasted.id }
    }

    case actions.COPY_STYLE: {
      const el = findById(elements, action.id)
      if (!el) return state
      return { ...state, styleClipboard: deepClone(el.styles) }
    }

    case actions.PASTE_STYLE: {
      if (!state.styleClipboard) return state
      const newElements = updateById(elements, action.id, el => ({
        ...el, styles: deepClone(state.styleClipboard)
      }))
      return { ...state, ...pushHistory(state), pages: updatePages(state, newElements) }
    }

    case actions.SET_DEVICE:
      return { ...state, device: action.device }

    case actions.UNDO: {
      if (!state.history.length) return state
      const previous = state.history[state.history.length - 1]
      return { ...state, history: state.history.slice(0, -1), future: [elements, ...state.future], pages: updatePages(state, previous) }
    }

    case actions.REDO: {
      if (!state.future.length) return state
      const next = state.future[0]
      return { ...state, history: [...state.history, elements], future: state.future.slice(1), pages: updatePages(state, next) }
    }

    case 'SET_PAGES':
      return { ...state, pages: action.pages }
    
    case 'SET_TRASHED_PAGES':
      return { ...state, trashedPages: action.trashedPages }

    case actions.ADD_PAGE: {
      const newPage = { id: `page-${Date.now()}`, name: action.name || 'New Page', slug: action.slug || `page-${Date.now()}`, elements: [] }
      return { ...state, pages: [...state.pages, newPage], activePage: newPage.id, selectedId: null, history: [], future: [] }
    }

    case actions.DELETE_PAGE: {
      if (state.pages.length === 1) return state
      const newPages = state.pages.filter(p => p.id !== action.id)
      const newActive = state.activePage === action.id ? newPages[0].id : state.activePage
      return { ...state, pages: newPages, activePage: newActive, selectedId: null }
    }

    case actions.TRASH_PAGE: {
      if (state.pages.length === 1) return state
      const page = state.pages.find(p => p.id === action.id)
      if (!page) return state
      const remaining = state.pages.filter(p => p.id !== action.id)
      const trashedPage = {
        ...page,
        trashedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      }
      return {
        ...state,
        pages: remaining,
        activePage: state.activePage === action.id ? remaining[0]?.id || null : state.activePage,
        trashedPages: [...(state.trashedPages || []), trashedPage]
      }
    }

    case actions.RESTORE_PAGE: {
      const pageToRestore = (state.trashedPages || []).find(p => p.id === action.id)
      if (!pageToRestore) return state
      const { trashedAt, expiresAt, ...cleanPage } = pageToRestore
      return {
        ...state,
        pages: [...state.pages, { 
          ...cleanPage, 
          elements: action.elements || cleanPage.elements || []  // blocks add karo
        }],
        trashedPages: (state.trashedPages || []).filter(p => p.id !== action.id),
        activePage: cleanPage.id,
      }
    }

    case actions.PERMANENT_DELETE_PAGE: {
      return {
        ...state,
        trashedPages: (state.trashedPages || []).filter(p => p.id !== action.id),
      }
    }

    case actions.RENAME_PAGE: {
      return { ...state, pages: state.pages.map(p => p.id === action.id ? { ...p, name: action.name, slug: action.slug || p.slug } : p) }
    }

    case actions.SET_ACTIVE_PAGE: {
      return { ...state, activePage: action.id, selectedId: null, history: [], future: [] }
    }

    case actions.DUPLICATE_PAGE: {
      const page = state.pages.find(p => p.id === action.id)
      if (!page) return state
      const newPage = { ...deepClone(page), id: `page-${Date.now()}`, name: `${page.name} Copy`, slug: `${page.slug}-copy` }
      const pageIndex = state.pages.findIndex(p => p.id === action.id)
      const newPages = [...state.pages]
      newPages.splice(pageIndex + 1, 0, newPage)
      return { ...state, pages: newPages, activePage: newPage.id, selectedId: null }
    }

    default:
      return state
  }
}