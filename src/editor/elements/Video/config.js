export const videoConfig = {
  type: 'video',
  label: 'Video',
  icon: '▶️',
  defaultStyles: {
    desktop: {
      width: '100%',
      height: '360px',
      borderRadius: '0px',
    },
    tablet: {
      height: '280px',
    },
    mobile: {
      height: '200px',
    },
  },
  defaultProps: {
    src: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
}