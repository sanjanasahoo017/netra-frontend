import { getResponsiveStyles } from './styleUtils'

export function exportToHTML(elements, device = 'desktop') {
  const renderElement = (el) => {
    const styles = getResponsiveStyles(el.styles, device)
    const styleStr = Object.entries(styles)
      .map(([k, v]) => `${camelToKebab(k)}:${v}`)
      .join(';')

    switch (el.type) {
      case 'section':
      case 'row':
      case 'column':
        return `<div style="${styleStr}">${(el.children || []).map(renderElement).join('')}</div>`

      case 'heading':
        return `<${el.props?.tag || 'h1'} style="${styleStr}">${el.props?.content || ''}</${el.props?.tag || 'h1'}>`

      case 'text':
        return `<p style="${styleStr}">${el.props?.content || ''}</p>`

      case 'button':
        return `<button style="${styleStr}">${el.props?.content || 'Click Me'}</button>`

      case 'image':
        return `<img src="${el.props?.src || ''}" alt="${el.props?.alt || ''}" style="${styleStr}" />`

      case 'video':
        return `<iframe src="${el.props?.src || ''}" style="${styleStr}" frameborder="0" allowfullscreen></iframe>`

      case 'spacer':
        return `<div style="${styleStr}"></div>`

      case 'divider':
        return `<hr style="${styleStr}" />`

      default:
        return ''
    }
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Netra Export</title>
</head>
<body>
  ${elements.map(renderElement).join('\n  ')}
</body>
</html>`
}

function camelToKebab(str) {
  return str.replace(/([A-Z])/g, '-$1').toLowerCase()
}