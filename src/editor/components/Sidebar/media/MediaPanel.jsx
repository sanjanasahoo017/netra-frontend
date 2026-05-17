import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { uploadMedia, getMedia, deleteMedia } from '../../../../api'

export default function MediaPanel() {
  const { siteId } = useParams()
  const [activeTab, setActiveTab] = useState('library')
  const [dragOver, setDragOver] = useState(false)
  const [mediaItems, setMediaItems] = useState([])
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const fileInputRef = useRef(null)
  const fileInputRef2 = useRef(null)

  useEffect(() => {
    fetchMedia()
  }, [siteId])

  const fetchMedia = async () => {
    try {
      setLoading(true)
      const res = await getMedia(siteId)
      setMediaItems(res.data)
    } catch (err) {
      console.log('Media fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredItems = mediaItems.filter(item => {
    const name = (item.originalName || item.url || '').toLowerCase()
    const matchSearch = name.includes(search.toLowerCase())
    const fmt = item.format || ''
    const matchFilter = filter === 'All' ? true :
      filter === 'Images' ? ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(fmt) :
      filter === 'Videos' ? ['mp4', 'mov', 'webm'].includes(fmt) : true
    return matchSearch && matchFilter
  })

  const handleUpload = async (files) => {
    if (!files || files.length === 0) return
    setUploading(true)
    try {
      for (const file of files) {
        const formData = new FormData()
        formData.append('file', file)
        const res = await uploadMedia(formData, siteId)
        setMediaItems(prev => [res.data, ...prev])
      }
    } catch (err) {
      alert('Upload failed: ' + (err?.response?.data?.message || err.message))
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (item, index) => {
    if (!confirm('Delete karna hai?')) return
    try {
      await deleteMedia(item.publicId, item.id)
      setMediaItems(prev => prev.filter((_, i) => i !== index))
    } catch (err) {
      alert('Delete failed!')
    }
  }

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-800">
        <p className="text-white text-xs font-medium">Media Library</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('library')}
          className={`flex-1 py-2 text-xs transition-all ${
            activeTab === 'library' ? 'text-white bg-gray-800' : 'text-gray-500 hover:text-gray-300'
          }`}>
          Library
        </button>
        <button
          onClick={() => setActiveTab('upload')}
          className={`flex-1 py-2 text-xs transition-all ${
            activeTab === 'upload' ? 'text-white bg-gray-800' : 'text-gray-500 hover:text-gray-300'
          }`}>
          Upload
        </button>
      </div>

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div className="p-3 overflow-y-auto">
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => {
              e.preventDefault()
              setDragOver(false)
              handleUpload(Array.from(e.dataTransfer.files))
            }}
            className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-all ${
              dragOver ? 'border-purple-500 bg-purple-900/20' : 'border-gray-700 hover:border-gray-500'
            }`}>
            <div className="text-3xl mb-2">☁️</div>
            {uploading ? (
              <p className="text-purple-400 text-xs animate-pulse">Uploading...</p>
            ) : (
              <>
                <p className="text-gray-400 text-xs text-center">Files yahan drag karo</p>
                <p className="text-gray-600 text-xs mt-1">ya</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-2 px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-lg">
                  Browse Files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf"
                  className="hidden"
                  onChange={e => handleUpload(Array.from(e.target.files))}
                />
                <p className="text-gray-600 text-xs mt-2">PNG, JPG, GIF, MP4, PDF</p>
              </>
            )}
          </div>

          {/* Recently Uploaded */}
          {mediaItems.length > 0 && (
            <div className="mt-3">
              <p className="text-gray-500 text-xs mb-2">Recently uploaded:</p>
              <div className="grid grid-cols-3 gap-1">
                {mediaItems.slice(0, 6).map((item, i) => (
                  <div key={i} className="aspect-square bg-gray-800 rounded-lg overflow-hidden relative group">
                    {item.format === 'pdf' ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-xl">📄</span>
                      </div>
                    ) : (
                      <img src={item.url} alt="" className="w-full h-full object-cover" />
                    )}
                    <button
                      onClick={() => handleDelete(item, i)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-600 hover:bg-red-700 text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Library Tab */}
      {activeTab === 'library' && (
        <div className="flex-1 overflow-y-auto p-3">

          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by filename..."
            className="w-full bg-gray-900 border border-gray-700 text-white text-xs rounded-lg px-3 py-2 mb-3 focus:outline-none focus:border-purple-500 placeholder-gray-600"
          />

          <div className="flex gap-1 mb-3">
            {['All', 'Images', 'Videos'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 py-1 text-xs rounded-lg transition-all ${
                  filter === f ? 'bg-purple-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-400'
                }`}>
                {f}
              </button>
            ))}
          </div>

          {loading && (
            <p className="text-gray-500 text-xs text-center py-8">Loading...</p>
          )}

          {!loading && filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="text-4xl mb-3">🖼️</div>
              <p className="text-gray-500 text-xs">Koi media nahi mila</p>
              <button
                onClick={() => fileInputRef2.current?.click()}
                className="mt-3 px-4 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-lg">
                Browse Files
              </button>
              <input
                ref={fileInputRef2}
                type="file"
                multiple
                accept="image/*,video/*,.pdf"
                className="hidden"
                onChange={e => handleUpload(Array.from(e.target.files))}
              />
            </div>
          )}

          {!loading && filteredItems.length > 0 && (
            <>
              <button
                onClick={() => fileInputRef2.current?.click()}
                className="w-full mb-3 py-1.5 border border-dashed border-gray-700 hover:border-purple-500 text-gray-500 hover:text-purple-400 text-xs rounded-lg transition-all">
                + Browse Files
              </button>
              <input
                ref={fileInputRef2}
                type="file"
                multiple
                accept="image/*,video/*,.pdf"
                className="hidden"
                onChange={e => handleUpload(Array.from(e.target.files))}
              />

              <div className="grid grid-cols-2 gap-2">
                {filteredItems.map((item, i) => (
                  <div
                    key={i}
                    className="aspect-square bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all relative group">

                    {item.format === 'pdf' ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-2xl">📄</span>
                      </div>
                    ) : (
                      <img src={item.url} alt={item.originalName || ''} className="w-full h-full object-cover" />
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(item, i)
                      }}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-600 hover:bg-red-700 text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center z-10">
                      ✕
                    </button>

                    <div
                      onClick={() => {
                        navigator.clipboard.writeText(item.url)
                        alert('URL copied! ✅')
                      }}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-end justify-center pb-2">
                      <span className="text-white text-xs bg-purple-600 px-2 py-1 rounded">
                        Copy URL
                      </span>
                    </div>

                    {item.originalName && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-all">
                        <p className="text-white text-xs truncate">{item.originalName}</p>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </>
          )}

        </div>
      )}

    </div>
  )
}