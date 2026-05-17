export const headingConfig = {
  type: 'heading',
  label: 'Heading',
  icon: 'H',
  defaultStyles: {
    desktop: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#111827',
      textAlign: 'left',
      paddingTop: '8px',
      paddingBottom: '8px',
    },
    tablet: {
      fontSize: '28px',
    },
    mobile: {
      fontSize: '22px',
    },
  },
  defaultProps: {
    content: 'Heading Text',
    tag: 'h1',
  },
}