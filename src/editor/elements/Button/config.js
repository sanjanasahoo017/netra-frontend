export const buttonConfig = {
  type: 'button',
  label: 'Button',
  icon: '⬜',
  defaultStyles: {
    desktop: {
      fontSize: '14px',
      fontWeight: '500',
      color: '#ffffff',
      backgroundColor: '#7C3AED',
      paddingTop: '10px',
      paddingBottom: '10px',
      paddingLeft: '24px',
      paddingRight: '24px',
      borderRadius: '8px',
      display: 'inline-block',
      cursor: 'pointer',
      border: 'none',
    },
    tablet: {},
    mobile: {},
  },
  defaultProps: {
    content: 'Click Me',
    href: '#',
  },
}