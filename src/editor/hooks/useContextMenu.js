import { useState } from 'react'

export function useContextMenu() {
  const [menu, setMenu] = useState(null)

  const openMenu = (e, elementId, elementIndex = 0) => {
    e.preventDefault()
    e.stopPropagation()
    setMenu({
      x: e.clientX,
      y: e.clientY,
      elementId,
      elementIndex,
    })
  }

  const closeMenu = () => {
    setMenu(null)
  }

  return {
    menu,
    openMenu,
    closeMenu,
  }
}