import { useState } from 'react'

const sections = [
  {
    id: 'hero-1',
    name: 'Hero — Center',
    category: 'Hero',
    thumbnail: null,
    data: {
      type: 'section',
      styles: { desktop: { width: '100%', paddingTop: '80px', paddingBottom: '80px', paddingLeft: '20px', paddingRight: '20px', backgroundColor: '#ffffff' }, tablet: {}, mobile: {} },
      props: {},
      children: [{
        type: 'row',
        props: {},
        styles: { desktop: { display: 'flex', flexDirection: 'row', width: '100%', alignItems: 'stretch', gap: '0px', flexWrap: 'nowrap' }, tablet: {}, mobile: { flexDirection: 'column' } },
        children: [{
          type: 'column',
          props: {},
          styles: { desktop: { flex: '1', padding: '12px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
          children: [
            { type: 'heading', props: { content: 'Welcome to Our Website', tag: 'h1' }, styles: { desktop: { fontSize: '48px', fontWeight: 'bold', color: '#111827', textAlign: 'center', paddingTop: '8px', paddingBottom: '8px' }, tablet: { fontSize: '36px' }, mobile: { fontSize: '28px' } } },
            { type: 'text', props: { content: 'Build beautiful websites without any coding knowledge.' }, styles: { desktop: { fontSize: '18px', color: '#6B7280', textAlign: 'center', lineHeight: '1.6', paddingTop: '8px', paddingBottom: '16px' }, tablet: {}, mobile: {} } },
            { type: 'button', props: { content: 'Get Started', href: '#' }, styles: { desktop: { fontSize: '16px', fontWeight: '500', color: '#ffffff', backgroundColor: '#7C3AED', paddingTop: '12px', paddingBottom: '12px', paddingLeft: '32px', paddingRight: '32px', borderRadius: '8px', display: 'inline-block', cursor: 'pointer', border: 'none' }, tablet: {}, mobile: {} } },
          ]
        }]
      }]
    }
  },
  {
    id: 'hero-2',
    name: 'Hero — Left + Image',
    category: 'Hero',
    thumbnail: null,
    data: {
      type: 'section',
      props: {},
      styles: { desktop: { width: '100%', paddingTop: '60px', paddingBottom: '60px', paddingLeft: '40px', paddingRight: '40px', backgroundColor: '#F9FAFB' }, tablet: {}, mobile: {} },
      children: [{
        type: 'row',
        props: {},
        styles: { desktop: { display: 'flex', flexDirection: 'row', width: '100%', alignItems: 'center', gap: '0px', flexWrap: 'nowrap' }, tablet: {}, mobile: { flexDirection: 'column' } },
        children: [
          {
            type: 'column', props: {},
            styles: { desktop: { flex: '1', padding: '20px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
            children: [
              { type: 'heading', props: { content: 'Grow Your Business Online', tag: 'h1' }, styles: { desktop: { fontSize: '40px', fontWeight: 'bold', color: '#111827', textAlign: 'left', paddingBottom: '12px' }, tablet: { fontSize: '32px' }, mobile: { fontSize: '26px' } } },
              { type: 'text', props: { content: 'Create stunning websites that convert visitors into customers.' }, styles: { desktop: { fontSize: '16px', color: '#6B7280', textAlign: 'left', lineHeight: '1.6', paddingBottom: '20px' }, tablet: {}, mobile: {} } },
              { type: 'button', props: { content: 'Start Free Trial', href: '#' }, styles: { desktop: { fontSize: '14px', fontWeight: '500', color: '#ffffff', backgroundColor: '#7C3AED', paddingTop: '12px', paddingBottom: '12px', paddingLeft: '28px', paddingRight: '28px', borderRadius: '8px', display: 'inline-block', cursor: 'pointer', border: 'none' }, tablet: {}, mobile: {} } },
            ]
          },
          {
            type: 'column', props: {},
            styles: { desktop: { flex: '1', padding: '20px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
            children: [
              { type: 'image', props: { src: 'https://placehold.co/600x400', alt: 'Hero Image' }, styles: { desktop: { width: '100%', height: 'auto', borderRadius: '12px' }, tablet: {}, mobile: {} } },
            ]
          }
        ]
      }]
    }
  },
  {
    id: 'features-1',
    name: 'Features — 3 Col',
    category: 'Features',
    thumbnail: null,
    data: {
      type: 'section',
      props: {},
      styles: { desktop: { width: '100%', paddingTop: '60px', paddingBottom: '60px', paddingLeft: '20px', paddingRight: '20px', backgroundColor: '#ffffff' }, tablet: {}, mobile: {} },
      children: [{
        type: 'row', props: {},
        styles: { desktop: { display: 'flex', flexDirection: 'row', width: '100%', alignItems: 'stretch', gap: '0px', flexWrap: 'nowrap' }, tablet: {}, mobile: { flexDirection: 'column' } },
        children: [
          { type: 'column', props: {}, styles: { desktop: { flex: '1', padding: '20px', textAlign: 'center' }, tablet: { width: '100%' }, mobile: { width: '100%' } }, children: [
            { type: 'heading', props: { content: '⚡ Fast', tag: 'h3' }, styles: { desktop: { fontSize: '24px', fontWeight: 'bold', color: '#111827', paddingBottom: '8px' }, tablet: {}, mobile: {} } },
            { type: 'text', props: { content: 'Lightning fast performance for your website.' }, styles: { desktop: { fontSize: '14px', color: '#6B7280', lineHeight: '1.6' }, tablet: {}, mobile: {} } },
          ]},
          { type: 'column', props: {}, styles: { desktop: { flex: '1', padding: '20px', textAlign: 'center' }, tablet: { width: '100%' }, mobile: { width: '100%' } }, children: [
            { type: 'heading', props: { content: '🎨 Beautiful', tag: 'h3' }, styles: { desktop: { fontSize: '24px', fontWeight: 'bold', color: '#111827', paddingBottom: '8px' }, tablet: {}, mobile: {} } },
            { type: 'text', props: { content: 'Stunning designs that impress your visitors.' }, styles: { desktop: { fontSize: '14px', color: '#6B7280', lineHeight: '1.6' }, tablet: {}, mobile: {} } },
          ]},
          { type: 'column', props: {}, styles: { desktop: { flex: '1', padding: '20px', textAlign: 'center' }, tablet: { width: '100%' }, mobile: { width: '100%' } }, children: [
            { type: 'heading', props: { content: '🔒 Secure', tag: 'h3' }, styles: { desktop: { fontSize: '24px', fontWeight: 'bold', color: '#111827', paddingBottom: '8px' }, tablet: {}, mobile: {} } },
            { type: 'text', props: { content: 'Enterprise grade security for peace of mind.' }, styles: { desktop: { fontSize: '14px', color: '#6B7280', lineHeight: '1.6' }, tablet: {}, mobile: {} } },
          ]},
        ]
      }]
    }
  },
  {
    id: 'cta-1',
    name: 'CTA — Dark',
    category: 'CTA',
    thumbnail: null,
    data: {
      type: 'section',
      props: {},
      styles: { desktop: { width: '100%', paddingTop: '60px', paddingBottom: '60px', paddingLeft: '20px', paddingRight: '20px', backgroundColor: '#111827' }, tablet: {}, mobile: {} },
      children: [{
        type: 'row', props: {},
        styles: { desktop: { display: 'flex', flexDirection: 'row', width: '100%', alignItems: 'center', gap: '0px', flexWrap: 'nowrap' }, tablet: {}, mobile: { flexDirection: 'column' } },
        children: [{
          type: 'column', props: {},
          styles: { desktop: { flex: '1', padding: '12px' }, tablet: { width: '100%' }, mobile: { width: '100%' } },
          children: [
            { type: 'heading', props: { content: 'Ready to Get Started?', tag: 'h2' }, styles: { desktop: { fontSize: '36px', fontWeight: 'bold', color: '#ffffff', textAlign: 'center', paddingBottom: '12px' }, tablet: { fontSize: '28px' }, mobile: { fontSize: '24px' } } },
            { type: 'text', props: { content: 'Join thousands of businesses already using our platform.' }, styles: { desktop: { fontSize: '16px', color: '#9CA3AF', textAlign: 'center', lineHeight: '1.6', paddingBottom: '24px' }, tablet: {}, mobile: {} } },
            { type: 'button', props: { content: 'Start For Free', href: '#' }, styles: { desktop: { fontSize: '16px', fontWeight: '600', color: '#ffffff', backgroundColor: '#7C3AED', paddingTop: '14px', paddingBottom: '14px', paddingLeft: '36px', paddingRight: '36px', borderRadius: '8px', display: 'inline-block', cursor: 'pointer', border: 'none' }, tablet: {}, mobile: {} } },
          ]
        }]
      }]
    }
  },
]

const categories = ['All', ...new Set(sections.map(s => s.category))]

export default function LibraryPanel({ onInsert }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = sections.filter(s => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-800">
        <p className="text-white text-xs font-medium">Library</p>
        <p className="text-gray-500 text-xs mt-0.5">Ready-made sections</p>
      </div>

      {/* Search */}
      <div className="px-3 pt-3">
        <input
          type="text"
          placeholder="Search sections..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500 placeholder-gray-600"
        />
      </div>

      {/* Category Filter */}
      <div className="px-3 pt-2 pb-1 flex gap-1 flex-wrap">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-2 py-1 text-xs rounded-lg transition-all ${
              activeCategory === cat
                ? 'bg-purple-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Sections List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filtered.map(section => (
          <div
            key={section.id}
            className="bg-gray-900 border border-gray-700 hover:border-purple-500 rounded-xl overflow-hidden group transition-all cursor-pointer"
            onClick={() => onInsert && onInsert(section.data)}>

            {/* Preview */}
            <div className="h-20 bg-gray-800 flex items-center justify-center relative">
              <div className="text-gray-600 text-xs">{section.category}</div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-purple-600/80 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <span className="text-white text-xs font-medium">+ Insert Section</span>
              </div>
            </div>

            {/* Name */}
            <div className="px-3 py-2">
              <p className="text-gray-300 text-xs">{section.name}</p>
              <p className="text-gray-600 text-xs mt-0.5">{section.category}</p>
            </div>

          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600 text-xs">Koi section nahi mila</p>
          </div>
        )}
      </div>

    </div>
  )
}