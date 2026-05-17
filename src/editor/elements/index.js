import { sectionConfig } from './Section/config'
import { rowConfig } from './Row/config'
import { columnConfig } from './Column/config'
import { headingConfig } from './Heading/config'
import { textConfig } from './Text/config'
import { buttonConfig } from './Button/config'
import { imageConfig } from './Image/config'
import { videoConfig } from './Video/config'
import { spacerConfig } from './Spacer/config'
import { dividerConfig } from './Divider/config'

export const elementConfigs = {
  section: sectionConfig,
  row: rowConfig,
  column: columnConfig,
  heading: headingConfig,
  text: textConfig,
  button: buttonConfig,
  image: imageConfig,
  video: videoConfig,
  spacer: spacerConfig,
  divider: dividerConfig,
}

export const createElement = (type, parentId = null) => {
  const config = elementConfigs[type]
  if (!config) return null
  return {
    id: `${type}-${Date.now()}`,
    type,
    parentId,
    styles: { ...config.defaultStyles },
    props: { ...config.defaultProps },
    children: config.defaultProps?.children !== undefined ? [] : undefined,
  }
}