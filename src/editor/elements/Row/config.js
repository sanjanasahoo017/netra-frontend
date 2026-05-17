export const rowConfig = {
  type: 'row',
  label: 'Row',
  icon: '➖',
  defaultStyles: {
    desktop: {
      display: 'flex',
      flexDirection: 'row',
      gap: '16px',
      width: '100%',
      paddingTop: '10px',
      paddingBottom: '10px',
    },
    tablet: {
      flexDirection: 'column',
    },
    mobile: {
      flexDirection: 'column',
    },
  },
  defaultProps: {
    children: [],
  },
}