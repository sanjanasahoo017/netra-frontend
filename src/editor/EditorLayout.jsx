import Toolbar from './components/Toolbar/Toolbar'
import Sidebar from './components/Sidebar/Sidebar'
import Canvas from './components/Canvas/Canvas'
import StylePanel from './components/StylePanel/StylePanel'
import { EditorProvider } from './store/editorContext'
import { DragProvider } from './store/dragContext'
import { useKeyboard } from './hooks/useKeyboard'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useEditor } from './store/editorContext'
import { getSiteById } from '../api'

function EditorInner() {
  useKeyboard()
  const { siteId } = useParams()
  const { dispatch } = useEditor()
  const [loading, setLoading] = useState(true)

 useEffect(() => {
  const loadSite = async () => {
    if (!siteId) return setLoading(false)
    try {
      const res = await getSiteById(siteId)
      const site = res.data

      const pages = site.pages.map((p, i) => ({
        id: `page-${i + 1}`,
        backendId: p._id?.toString(),
        slug: p.slug || `page-${i + 1}`,
        name: p.title || p.slug || 'Home',
        elements: p.blocks || []
      }))

      const trashedPages = (site.trashedPages || []).map(p => ({
        id: p.id || p.backendId,
        backendId: p.backendId || p.id,
        slug: p.slug,
        name: p.name,
        trashedAt: p.trashedAt,
        expiresAt: p.expiresAt,
      }))

      dispatch({ type: 'SET_PAGES', pages })
      dispatch({ type: 'SET_TRASHED_PAGES', trashedPages })
    } catch (err) {
      console.log('Site load error:', err)
    } finally {
      setLoading(false)
    }
  }
  loadSite()
}, [siteId])

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-950 items-center justify-center">
        <p className="text-gray-400 text-sm">Loading editor...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-gray-950 overflow-hidden">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <Canvas />
        <StylePanel />
      </div>
    </div>
  )
}

export default function EditorLayout() {
  return (
    <EditorProvider>
      <DragProvider>
        <EditorInner />
      </DragProvider>
    </EditorProvider>
  )
}