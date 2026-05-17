export function findElementById(elements, id) {
  for (const el of elements) {
    if (el.id === id) return el
    if (el.children?.length) {
      const found = findElementById(el.children, id)
      if (found) return found
    }
  }
  return null
}

export function findParentOf(elements, id, parent = null) {
  for (const el of elements) {
    if (el.id === id) return parent
    if (el.children?.length) {
      const found = findParentOf(el.children, id, el)
      if (found !== undefined) return found
    }
  }
  return undefined
}

export function updateElementById(elements, id, updater) {
  return elements.map(el => {
    if (el.id === id) return updater(el)
    if (el.children?.length) {
      return { ...el, children: updateElementById(el.children, id, updater) }
    }
    return el
  })
}

export function deleteElementById(elements, id) {
  return elements
    .filter(el => el.id !== id)
    .map(el => el.children?.length
      ? { ...el, children: deleteElementById(el.children, id) }
      : el
    )
}

export function flattenElements(elements, result = []) {
  for (const el of elements) {
    result.push(el)
    if (el.children?.length) flattenElements(el.children, result)
  }
  return result
}

export function canAcceptChildren(type) {
  return ['section', 'row', 'column'].includes(type)
}

export function generateId(type) {
  return `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
}