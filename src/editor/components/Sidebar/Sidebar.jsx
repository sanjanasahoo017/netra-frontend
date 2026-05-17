import { useState } from 'react'
import ElementsPanel from './blocks/ElementsPanel'
import LayersPanel from './layers/LayersPanel'
import PagesPanel from './pages/PagesPanel'
import MediaPanel from './media/MediaPanel'
import LibraryPanel from './library/LibraryPanel'
import { useEditor } from '../../store/editorContext'
import { actions } from '../../store/editorStore'

const sidebarTabs = [
  { id: 'blocks', label: 'Blocks', icon: '⊞' },
  { id: 'layers', label: 'Layers', icon: '≡' },
  { id: 'library', label: 'Library', icon: '🎨' },
  { id: 'pages', label: 'Pages', icon: '📄' },
  { id: 'media', label: 'Media', icon: '🖼️' },
]

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState('blocks')
  const { state, dispatch } = useEditor()

  const handleInsertSection = (sectionData) => {
    const currentPage = state.pages.find(p => p.id === state.activePage)
    const elements = currentPage?.elements || []

    const makeId = (type) => `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`

    const assignIds = (el) => ({
      ...el,
      id: makeId(el.type),
      children: el.children ? el.children.map(assignIds) : undefined,
    })

    const newSection = assignIds(sectionData)

    dispatch({
      type: actions.ADD_ELEMENT,
      elementType: 'section',
      parentId: null,
      atIndex: elements.length,
      _prebuilt: newSection,
    })

    setActiveTab('blocks')
  }

  return (
    <div className="flex h-full">

      {/* Icon Rail */}
      <div className="w-16 bg-gray-950 border-r border-gray-800 flex flex-col items-center py-3 gap-1">
        {sidebarTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${
              activeTab === tab.id
                ? 'bg-gray-800 text-white'
                : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900'
            }`}>
            <span className="text-lg">{tab.icon}</span>
            <span style={{ fontSize: '9px' }} className="text-xs">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Panel Content */}
      <div className="w-52 bg-gray-950 border-r border-gray-800 flex flex-col h-full overflow-hidden">
        {activeTab === 'blocks' && <ElementsPanel />}
        {activeTab === 'layers' && <LayersPanel />}
        {activeTab === 'library' && <LibraryPanel onInsert={handleInsertSection} />}
        {activeTab === 'pages' && <PagesPanel />}
        {activeTab === 'media' && <MediaPanel />}
      </div>

    </div>
  )
}