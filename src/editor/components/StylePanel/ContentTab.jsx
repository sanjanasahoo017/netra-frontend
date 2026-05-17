export default function ContentTab({ element, onPropChange, onStyleChange, styles }) {

  // Heading
  if (element.type === 'heading') {
    return (
      <div className="p-4 space-y-4">
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Text</label>
          <textarea
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2.5 border border-gray-700 focus:outline-none focus:border-purple-500 resize-none"
            rows={3}
            value={element.props?.content || ''}
            onChange={e => onPropChange('content', e.target.value)}
          />
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">HTML Tag</label>
          <select
            value={element.props?.tag || 'h2'}
            onChange={e => onPropChange('tag', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
            {['h1','h2','h3','h4','h5','h6','p','span','div'].map(t => (
              <option key={t} value={t}>{t.toUpperCase()}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Link</label>
          <input
            type="text"
            placeholder="https://"
            value={element.props?.href || ''}
            onChange={e => onPropChange('href', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>
    )
  }

  // Text
  if (element.type === 'text') {
    return (
      <div className="p-4 space-y-4">
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Text</label>
          <textarea
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2.5 border border-gray-700 focus:outline-none focus:border-purple-500 resize-none"
            rows={5}
            value={element.props?.content || ''}
            onChange={e => onPropChange('content', e.target.value)}
          />
        </div>
      </div>
    )
  }

  // Button
  if (element.type === 'button') {
    return (
      <div className="p-4 space-y-4">
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Text</label>
          <input
            type="text"
            value={element.props?.content || ''}
            onChange={e => onPropChange('content', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Link</label>
          <input
            type="text"
            placeholder="https://"
            value={element.props?.href || ''}
            onChange={e => onPropChange('href', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Target</label>
          <select
            value={element.props?.target || '_self'}
            onChange={e => onPropChange('target', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500">
            <option value="_self">Same Tab</option>
            <option value="_blank">New Tab</option>
          </select>
        </div>
      </div>
    )
  }

  // Image
  if (element.type === 'image') {
    return (
      <div className="p-4 space-y-4">
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Image URL</label>
          <input
            type="text"
            value={element.props?.src || ''}
            onChange={e => onPropChange('src', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
          {element.props?.src && (
            <img src={element.props.src} alt="" className="w-full mt-2 rounded-lg object-cover" style={{ maxHeight: 100 }} />
          )}
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Alt Text</label>
          <input
            type="text"
            value={element.props?.alt || ''}
            onChange={e => onPropChange('alt', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">Link</label>
          <input
            type="text"
            placeholder="https://"
            value={element.props?.href || ''}
            onChange={e => onPropChange('href', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>
    )
  }

  // Video
  if (element.type === 'video') {
    return (
      <div className="p-4 space-y-4">
        <div>
          <label className="text-gray-400 text-xs mb-1.5 block">YouTube Embed URL</label>
          <input
            type="text"
            value={element.props?.src || ''}
            onChange={e => onPropChange('src', e.target.value)}
            className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>
    )
  }

  // Spacer
  if (element.type === 'spacer') {
    return (
      <div className="p-4">
        <label className="text-gray-400 text-xs mb-1.5 block">Height</label>
        <input
          type="number"
          value={parseInt(styles.height) || 40}
          onChange={e => onStyleChange('height', `${e.target.value}px`)}
          className="w-full bg-gray-900 text-white text-xs rounded-lg p-2 border border-gray-700 focus:outline-none focus:border-purple-500"
        />
      </div>
    )
  }

  // Section / Row / Column / Divider
  return (
    <div className="p-4 flex items-center justify-center h-24">
      <p className="text-gray-600 text-xs text-center">
        Style tab mein styling options hain
      </p>
    </div>
  )
}