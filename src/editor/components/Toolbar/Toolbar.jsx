import DeviceSwitcher from './DeviceSwitcher'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'
import { exportToHTML } from '../../utils/exportUtils'
import { savePage, publishSite } from "../../../api";
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import PageManager from './PageManager'


export default function Toolbar() {
  const { state } = useEditor()
  const { undo, redo } = useEditorActions()
  const { siteId } = useParams()
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)

  const currentPage = state.pages.find(p => p.id === state.activePage)

  const handleExport = () => {
  const html = exportToHTML(currentPage?.elements || [])
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${currentPage?.slug || 'page'}.html`
  a.click()
  URL.revokeObjectURL(url)
}

  // Save karo
  const handleSave = async () => {
    if (!siteId) return alert('Site ID nahi mila!')
    try {
      setSaving(true)
      await savePage({
        siteId,
        slug: currentPage?.name?.toLowerCase() || 'home',
        title: currentPage?.name || 'Home',
        blocks: currentPage?.elements || []
      })
      alert('Saved! ✅')
    } catch (err) {
      alert('Save failed: ' + (err?.response?.data?.message || err.message))
    } finally {
      setSaving(false)
    }
  }

  // Publish karo
const handlePublish = async () => {
  if (!siteId) return alert('Site ID nahi mila!')
  try {
    setPublishing(true)
    await savePage({
      siteId,
      slug: currentPage?.name?.toLowerCase() || 'home',
      title: currentPage?.name || 'Home',
      blocks: currentPage?.elements || []
    })
    const res = await publishSite(siteId, currentPage?.name?.toLowerCase() || 'home')
    alert(`Published! 🚀\nURL: ${res.data.url}`)
  } catch (err) {
    alert('Publish failed: ' + (err?.response?.data?.message || err.message))
  } finally {
    setPublishing(false)
  }
}

  return (
    <div className="h-12 bg-gray-950 border-b border-gray-800 flex items-center justify-between px-4 z-50">

      {/* Left — Logo */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-sm"
          style={{ background: 'linear-gradient(135deg, #534AB7, #1D9E75)' }}>
          N
        </div>
        <span className="text-white text-sm font-medium">
          {currentPage?.name || 'Untitled'}
        </span>
      </div>
      {/* Left — Logo + Page Manager */}
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-sm"
          style={{ background: 'linear-gradient(135deg, #534AB7, #1D9E75)' }}>
          N
        </div>
        <PageManager />
      </div>

      {/* Center — Device Switcher */}
      <DeviceSwitcher />

      {/* Right — Actions */}
      <div className="flex items-center gap-2">

        {/* Undo */}
        <button
          onClick={undo}
          disabled={state.history.length === 0}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30 transition-all"
          title="Undo (Ctrl+Z)">
          ↩
        </button>

        {/* Redo */}
        <button
          onClick={redo}
          disabled={state.future.length === 0}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30 transition-all"
          title="Redo (Ctrl+Y)">
          ↪
        </button>

        <div className="w-px h-5 bg-gray-700 mx-1" />

        {/* Preview */}
        <button className="px-3 py-1.5 text-xs text-gray-300 border border-gray-700 rounded-lg hover:border-gray-500 hover:text-white transition-all">
          Preview
        </button>

        {/* Export */}
        <button
          onClick={handleExport}
          className="px-3 py-1.5 text-xs text-gray-300 border border-gray-700 rounded-lg hover:border-gray-500 hover:text-white transition-all">
          Export
        </button>

        {/* Save */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-3 py-1.5 text-xs text-gray-300 border border-gray-700 rounded-lg hover:border-gray-500 hover:text-white transition-all disabled:opacity-50">
          {saving ? 'Saving...' : 'Save 💾'}
        </button>

        {/* Publish */}
        <button
          onClick={handlePublish}
          disabled={publishing}
          className="px-4 py-1.5 text-xs font-medium text-white rounded-lg transition-all disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, #534AB7, #1D9E75)' }}>
          {publishing ? 'Publishing...' : 'Publish 🚀'}
        </button>

      </div>
    </div>
  )
}