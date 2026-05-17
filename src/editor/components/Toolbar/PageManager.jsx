import { useState, useRef, useEffect } from 'react'
import { useEditor } from '../../store/editorContext'
import { actions } from '../../store/editorStore'

function AddPageModal({ onAdd, onClose }) {
  const [name, setName] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = () => {
    if (!name.trim()) return
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    onAdd(name.trim(), slug)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5 w-72 shadow-2xl">
        <p className="text-white text-sm font-medium mb-4">New Page</p>

        <div className="mb-3">
          <label className="text-gray-400 text-xs mb-1 block">Page Name</label>
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
            placeholder="About Us"
            className="w-full bg-gray-800 border border-gray-600 text-white text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="mb-4">
          <label className="text-gray-400 text-xs mb-1 block">Slug (URL)</label>
          <input
            type="text"
            value={name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}
            readOnly
            className="w-full bg-gray-800 border border-gray-700 text-gray-500 text-sm rounded-lg px-3 py-2"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2 text-xs text-gray-400 border border-gray-700 rounded-lg hover:text-white">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="flex-1 py-2 text-xs text-white bg-purple-600 rounded-lg hover:bg-purple-700 disabled:opacity-50">
            Add Page
          </button>
        </div>
      </div>
    </div>
  )
}

function RenameModal({ page, onRename, onClose }) {
  const [name, setName] = useState(page.name)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    inputRef.current?.select()
  }, [])

  const handleSubmit = () => {
    if (!name.trim()) return
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    onRename(page.id, name.trim(), slug)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5 w-72 shadow-2xl">
        <p className="text-white text-sm font-medium mb-4">Rename Page</p>
        <input
          ref={inputRef}
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
          className="w-full bg-gray-800 border border-gray-600 text-white text-sm rounded-lg px-3 py-2 mb-4 focus:outline-none focus:border-purple-500"
        />
        <div className="flex gap-2">
          <button onClick={onClose}
            className="flex-1 py-2 text-xs text-gray-400 border border-gray-700 rounded-lg hover:text-white">
            Cancel
          </button>
          <button onClick={handleSubmit}
            className="flex-1 py-2 text-xs text-white bg-purple-600 rounded-lg hover:bg-purple-700">
            Rename
          </button>
        </div>
      </div>
    </div>
  )
}

export default function PageManager() {
  const { state, dispatch } = useEditor()
  const [isOpen, setIsOpen] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [renameTarget, setRenameTarget] = useState(null)
  const [contextPage, setContextPage] = useState(null)
  const dropdownRef = useRef(null)

  const activePage = state.pages.find(p => p.id === state.activePage)

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false)
        setContextPage(null)
      }
    }
    window.addEventListener('mousedown', handleClick)
    return () => window.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSetActive = (id) => {
    dispatch({ type: actions.SET_ACTIVE_PAGE, id })
    setIsOpen(false)
  }

  const handleAddPage = (name, slug) => {
    dispatch({ type: actions.ADD_PAGE, name, slug })
  }

  const handleDeletePage = (id) => {
    if (state.pages.length === 1) return
    dispatch({ type: actions.DELETE_PAGE, id })
    setContextPage(null)
  }

  const handleDuplicatePage = (id) => {
    dispatch({ type: actions.DUPLICATE_PAGE, id })
    setContextPage(null)
  }

  const handleRename = (id, name, slug) => {
    dispatch({ type: actions.RENAME_PAGE, id, name, slug })
  }

  return (
    <>
      <div ref={dropdownRef} className="relative">

        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen(v => !v)}
          className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 border border-gray-700 rounded-lg text-white text-xs hover:border-gray-500 transition-all">
          <span className="max-w-24 truncate">{activePage?.name || 'Home'}</span>
          <span className="text-gray-400">▾</span>
        </button>

        {/* Dropdown */}
        {isOpen && (
          <div className="absolute top-9 left-0 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl py-1.5 w-56 z-50">

            {/* Pages List */}
            <div className="max-h-64 overflow-y-auto">
              {state.pages.map(page => (
                <div
                  key={page.id}
                  className={`flex items-center justify-between px-3 py-2 cursor-pointer group transition-all ${
                    page.id === state.activePage
                      ? 'bg-purple-700 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                  onClick={() => handleSetActive(page.id)}>

                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-xs">📄</span>
                    <span className="text-xs truncate">{page.name}</span>
                  </div>

                  {/* Page Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                    <button
                      onClick={e => { e.stopPropagation(); setRenameTarget(page) }}
                      className="p-1 rounded hover:bg-gray-700 text-gray-400 hover:text-white text-xs"
                      title="Rename">✏️</button>
                    <button
                      onClick={e => { e.stopPropagation(); handleDuplicatePage(page.id) }}
                      className="p-1 rounded hover:bg-gray-700 text-gray-400 hover:text-white text-xs"
                      title="Duplicate">⧉</button>
                    {state.pages.length > 1 && (
                      <button
                        onClick={e => { e.stopPropagation(); handleDeletePage(page.id) }}
                        className="p-1 rounded hover:bg-red-600 text-gray-400 hover:text-white text-xs"
                        title="Delete">✕</button>
                    )}
                  </div>

                </div>
              ))}
            </div>

            <div className="border-t border-gray-800 mt-1 pt-1">
              <button
                onClick={() => { setShowAddModal(true); setIsOpen(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-purple-400 hover:bg-gray-800 hover:text-purple-300 transition-all">
                <span>+</span> New Page
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Add Page Modal */}
      {showAddModal && (
        <AddPageModal
          onAdd={handleAddPage}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {/* Rename Modal */}
      {renameTarget && (
        <RenameModal
          page={renameTarget}
          onRename={handleRename}
          onClose={() => setRenameTarget(null)}
        />
      )}
    </>
  )
}