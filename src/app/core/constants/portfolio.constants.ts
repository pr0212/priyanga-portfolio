export const APP_CONSTANTS = {
  APP_NAME: 'Priyanga Portfolio',

  NAVIGATION: [
    { label: 'Home', path: '#home' },
    { label: 'About', path: '#about' },
    { label: 'Skills', path: '#skills' },
    { label: 'Experience', path: '#experience' },
    { label: 'Projects', path: '#projects' },
    { label: 'Moments', path: '#professional-moments' },
    { label: 'Contact', path: '#contact' }
  ],

  ANIMATION: {
    DURATION: 700,
    SCROLL_THRESHOLD: 0.1,
    ROOT_MARGIN: '0px 0px -40px 0px'
  },


  UI: {
    SCROLL_OFFSET: 110,
    COPY_FEEDBACK_DURATION: 2000
  },

  ASSETS: {
    RESUME: '/Priyanga_R_Resume.pdf'
  }
} as const;