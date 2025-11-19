import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}'
  ],
  future: {
    hoverOnlyWhenSupported: true
  },
  theme: {
    extend: {
      colors: {
        primary: '#4B47F5',
        secondary: '#0A0E2A',
        accent: '#00E5FF',
        light: '#EAEDFF'
      },
      fontFamily: {
        heading: ['Montserrat', 'ui-sans-serif', 'system-ui'],
        body: ['Lato', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: [],
}

export default config
