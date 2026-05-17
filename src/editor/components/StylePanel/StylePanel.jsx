import { useState } from 'react'
import { useEditor } from '../../store/editorContext'
import { useEditorActions } from '../../hooks/useEditorActions'
import { getResponsiveStyles, mergeStyles } from '../../utils/styleUtils'
import { findElementById } from '../../utils/elementUtils'
import ContentTab from './ContentTab'
import StyleTab from './StyleTab'
import AdvancedTab from './AdvancedTab'

export default function StylePanel() {
  const { state } = useEditor()
  const { updateElement } = useEditorActions()
  const [activeTab, setActiveTab] = useState('content')

  const currentPage = state.pages.find(p => p.id === state.activePage)
  const elements = currentPage?.elements || []
  const selected = state.selectedId ? findElementById(elements, state.selectedId) : null

  if (!selected) {
    return (
      <div className="w-64 bg-gray-950 border-l border-gray-800 flex items-center justify-center">
        <div className="text-center px-6">
          <p className="text-3xl mb-3">🎨</p>
          <p className="text-gray-500 text-xs">Element select karo styles dekhne ke liye</p>
        </div>
      </div>
    )
  }

  const currentStyles = getResponsiveStyles(selected.styles, state.device)

  const handleStyleChange = (key, value) => {
    const updatedStyles = mergeStyles(selected.styles, {
      [state.device]: { [key]: value }
    })
    updateElement(selected.id, { ...selected, styles: updatedStyles })
  }

  const handlePropChange = (key, value) => {
    updateElement(selected.id, {
      ...selected,
      props: { ...selected.props, [key]: value }
    })
  }

  const tabs = [
    { id: 'content', label: 'Content' },
    { id: 'style', label: 'Style' },
    { id: 'advanced', label: 'Advanced' },
  ]

  return (
    <div className="w-64 bg-gray-950 border-l border-gray-800 flex flex-col h-full overflow-hidden">

      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-800">
        <p className="text-white text-xs font-medium capitalize">{selected.type}</p>
        <p className="text-gray-600 text-xs mt-0.5 truncate">{selected.id}</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 text-xs font-medium transition-all ${
              activeTab === tab.id
                ? 'text-white border-b-2 border-purple-500 bg-gray-900'
                : 'text-gray-500 hover:text-gray-300'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'content' && (
          <ContentTab
            element={selected}
            onPropChange={handlePropChange}
            onStyleChange={handleStyleChange}
            styles={currentStyles}
          />
        )}
        {activeTab === 'style' && (
          <StyleTab
            element={selected}
            styles={currentStyles}
            onChange={handleStyleChange}
          />
        )}
        {activeTab === 'advanced' && (
          <AdvancedTab
            element={selected}
            styles={currentStyles}
            onChange={handleStyleChange}
            onPropChange={handlePropChange}
          />
        )}
      </div>

    </div>
  )
}