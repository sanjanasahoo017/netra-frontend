export function getResponsiveStyles(styles, device) {
  if (!styles) return {}
  const base = styles.desktop || {}
  const override = styles[device] || {}
  return { ...base, ...override }
}

export function mergeStyles(existing, updates) {
  return {
    ...existing,
    desktop: { ...(existing.desktop || {}), ...(updates.desktop || {}) },
    tablet: { ...(existing.tablet || {}), ...(updates.tablet || {}) },
    mobile: { ...(existing.mobile || {}), ...(updates.mobile || {}) },
  }
}

export function pxToNum(val) {
  if (!val) return 0
  return parseInt(val.toString().replace('px', '')) || 0
}

export function numToPx(val) {
  if (val === '' || val === undefined || val === null) return '0px'
  return `${val}px`
}

export function styleObjToString(styleObj) {
  return Object.entries(styleObj)
    .map(([k, v]) => `${camelToKebab(k)}: ${v}`)
    .join('; ')
}

function camelToKebab(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}