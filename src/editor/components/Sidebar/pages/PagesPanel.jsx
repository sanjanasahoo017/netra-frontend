import { useState, useRef, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useEditor } from '../../../store/editorContext'
import { actions } from '../../../store/editorStore'
import { deletePage, restorePage, permanentDeletePage } from '../../../../api'

function getDaysLeft(expiresAt) {
  const now = new Date()
  const exp = new Date(expiresAt)
  const diff = Math.ceil((exp - now) / (1000 * 60 * 60 * 24))
  return Math.max(0, diff)
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

function TrashPanel({ onClose, siteId }) {
  const { state, dispatch } = useEditor()
  const trashedPages = state.trashedPages || []
  const [deletingId, setDeletingId] = useState(null)
  const [restoringId, setRestoringId] = useState(null)

const handleRestore = async (page) => {
  try {
    setRestoringId(page.id)
    const res = await restorePage(siteId, page.backendId || page.id)
    // Backend se restored page ka blocks lo
    const restoredBlocks = res.data.page?.blocks || []
    dispatch({ 
      type: actions.RESTORE_PAGE, 
      id: page.id,
      elements: restoredBlocks  // blocks pass karo
    })
  } catch (err) {
    alert('Restore failed: ' + err.message)
  } finally {
    setRestoringId(null)
  }
}

const handlePermanentDelete = async (page) => {
  if (!confirm('Permanently delete? This cannot be undone!')) return
  try {
    setDeletingId(page.id)
    await permanentDeletePage(siteId, page.backendId || page.id)  // ← backendId
    dispatch({ type: actions.PERMANENT_DELETE_PAGE, id: page.id })
  } catch (err) {
    alert('Delete failed: ' + err.message)
  } finally {
    setDeletingId(null)
  }
}

  const handleEmptyTrash = async () => {
    if (!confirm('Permanently delete all? This can’t be undone!')) return
    for (const page of trashedPages) {
      try {
        await permanentDeletePage(siteId, page.id)
        dispatch({ type: actions.PERMANENT_DELETE_PAGE, id: page.id })
      } catch (err) {
        console.error('Delete failed for:', page.name)
      }
    }
  }

  return (
    <div className="flex flex-col h-full">

      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xs transition-all">
            ←
          </button>
          <p className="text-white text-xs font-medium">🗑 Trash</p>
        </div>
        <span className="text-gray-600 text-xs">{trashedPages.length} items</span>
      </div>

      {trashedPages.length > 0 && (
        <div className="mx-3 mt-3 px-3 py-2 bg-amber-900/30 border border-amber-700/50 rounded-lg">
          <p className="text-amber-400 text-xs">
            ⚠️ Pages will be permanently deleted after 7 days.
          </p>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-3 space-y-2">

        {trashedPages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-4xl mb-3">🗑️</p>
            <p className="text-gray-500 text-xs">Trash empty hai</p>
            <p className="text-gray-600 text-xs mt-1">Deleted pages yahan dikhenge</p>
          </div>
        )}

        {trashedPages.map(page => {
          const daysLeft = getDaysLeft(page.expiresAt)
          const isExpiringSoon = daysLeft <= 7

          return (
            <div key={page.id} className="bg-gray-900 border border-gray-700 rounded-xl p-3">

              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium truncate">{page.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">/{page.slug}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ml-2 flex-shrink-0 ${
                  isExpiringSoon
                    ? 'bg-red-900/50 text-red-400 border border-red-700/50'
                    : 'bg-gray-800 text-gray-400'
                }`}>
                  {daysLeft}d left
                </span>
              </div>

              <div className="flex items-center gap-1 mb-3">
                <span className="text-gray-600 text-xs">Deleted:</span>
                <span className="text-gray-500 text-xs">{formatDate(page.trashedAt)}</span>
              </div>

              {isExpiringSoon && (
                <div className="mb-2 px-2 py-1 bg-red-900/20 border border-red-800/40 rounded-lg">
                  <p className="text-red-400 text-xs">
                    ⚠️ {daysLeft === 0 ? 'Today it will expire!' : `Will expire in ${daysLeft} days.`}
                  </p>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => handleRestore(page)}
                  disabled={restoringId === page.id}
                  className="flex-1 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-lg transition-all disabled:opacity-50">
                  {restoringId === page.id ? '...' : '↩ Restore'}
                </button>
                <button
                  onClick={() => handlePermanentDelete(page)}
                  disabled={deletingId === page.id}
                  className="flex-1 py-1.5 bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white text-xs rounded-lg transition-all disabled:opacity-50">
                  {deletingId === page.id ? '...' : '🗑 Delete'}
                </button>
              </div>

            </div>
          )
        })}

      </div>

      {trashedPages.length > 0 && (
        <div className="p-3 border-t border-gray-800">
          <button
            onClick={handleEmptyTrash}
            className="w-full py-2 bg-red-900/30 hover:bg-red-600 border border-red-800/50 text-red-400 hover:text-white text-xs rounded-lg transition-all">
            🗑 Empty Trash
          </button>
        </div>
      )}

    </div>
  )
}

export default function PagesPanel() {
  const { state, dispatch } = useEditor()
  const { siteId } = useParams()
  const [showAdd, setShowAdd] = useState(false)
  const [newName, setNewName] = useState('')
  const [renamingId, setRenamingId] = useState(null)
  const [renameValue, setRenameValue] = useState('')
  const [showTrash, setShowTrash] = useState(false)
  const [trashingId, setTrashingId] = useState(null)
  const inputRef = useRef(null)

  const trashedCount = (state.trashedPages || []).length

  useEffect(() => {
    if (showAdd) inputRef.current?.focus()
  }, [showAdd])

  const handleAdd = () => {
    if (!newName.trim()) return
    const slug = newName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    dispatch({ type: actions.ADD_PAGE, name: newName.trim(), slug })
    setNewName('')
    setShowAdd(false)
  }

  const handleRename = (id) => {
    if (!renameValue.trim()) return
    const slug = renameValue.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    dispatch({ type: actions.RENAME_PAGE, id, name: renameValue.trim(), slug })
    setRenamingId(null)
  }

const handleTrash = async (page, e) => {
  e.stopPropagation()
  if (state.pages.length <= 1) return
  try {
    setTrashingId(page.id)
    await deletePage(siteId, page.backendId || page.id)  // ← backendId use karo
    dispatch({ type: actions.TRASH_PAGE, id: page.id })
  } catch (err) {
    alert('Failed: ' + err.message)
  } finally {
    setTrashingId(null)
  }
}

  if (showTrash) {
    return <TrashPanel onClose={() => setShowTrash(false)} siteId={siteId} />
  }

  return (
    <div className="flex flex-col h-full">

      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <p className="text-white text-xs font-medium">Pages</p>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowTrash(true)}
            className="relative w-7 h-7 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-white flex items-center justify-center transition-all"
            title="Trash">
            🗑
            {trashedCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center"
                style={{ fontSize: '9px' }}>
                {trashedCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setShowAdd(v => !v)}
            className="w-7 h-7 rounded-lg bg-gray-800 hover:bg-purple-600 text-gray-400 hover:text-white flex items-center justify-center text-sm transition-all">
            +
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="px-3 py-2 border-b border-gray-800">
          <input
            ref={inputRef}
            type="text"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') handleAdd()
              if (e.key === 'Escape') setShowAdd(false)
            }}
            placeholder="Page name..."
            className="w-full bg-gray-800 border border-gray-700 text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
          />
          <div className="flex gap-1 mt-1.5">
            <button onClick={handleAdd}
              className="flex-1 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-lg">
              Add
            </button>
            <button onClick={() => setShowAdd(false)}
              className="flex-1 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs rounded-lg">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-2">
        {state.pages.map(page => (
          <div
            key={page.id}
            onClick={() => dispatch({ type: actions.SET_ACTIVE_PAGE, id: page.id })}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg mb-1 cursor-pointer group transition-all ${
              page.id === state.activePage
                ? 'bg-purple-700 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}>

            <span className="text-xs">📄</span>

            {renamingId === page.id ? (
              <input
                autoFocus
                type="text"
                value={renameValue}
                onChange={e => setRenameValue(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleRename(page.id)
                  if (e.key === 'Escape') setRenamingId(null)
                }}
                onBlur={() => handleRename(page.id)}
                onClick={e => e.stopPropagation()}
                className="flex-1 bg-gray-900 text-white text-xs rounded px-1 py-0.5 focus:outline-none"
              />
            ) : (
              <span className="flex-1 text-xs truncate">{page.name}</span>
            )}

            <div className="hidden group-hover:flex items-center gap-1">
              <button
                onClick={e => { e.stopPropagation(); setRenamingId(page.id); setRenameValue(page.name) }}
                className="text-xs hover:text-white p-0.5" title="Rename">✏️</button>
              <button
                onClick={e => { e.stopPropagation(); dispatch({ type: actions.DUPLICATE_PAGE, id: page.id }) }}
                className="text-xs hover:text-white p-0.5" title="Duplicate">⧉</button>
              {state.pages.length > 1 && (
                <button
                  onClick={e => handleTrash(page, e)}
                  disabled={trashingId === page.id}
                  className="text-xs hover:text-red-400 p-0.5 disabled:opacity-50"
                  title="Move to Trash">
                  {trashingId === page.id ? '...' : '🗑'}
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}
