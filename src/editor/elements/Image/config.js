export const imageConfig = {
  type: 'image',
  label: 'Image',
  icon: '🖼️',
  defaultStyles: {
    desktop: {
      width: '100%',
      height: 'auto',
      borderRadius: '0px',
      objectFit: 'cover',
    },
    tablet: {},
    mobile: {},
  },
  defaultProps: {
    src: 'https://placehold.co/800x400',
    alt: 'Image',
  },
}