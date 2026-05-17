import { createContext, useContext, useState } from 'react'

const DragContext = createContext(null)

export function DragProvider({ children }) {
  const [dragType, setDragType] = useState(null)
  const [draggingId, setDraggingId] = useState(null)

  return (
    <DragContext.Provider value={{ dragType, setDragType, draggingId, setDraggingId }}>
      {children}
    </DragContext.Provider>
  )
}

export function useDragContext() {
  return useContext(DragContext)
}