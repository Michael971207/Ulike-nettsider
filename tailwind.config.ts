import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        blush: '#FFF6F4',
        rose: '#F5D4D8',
        berry: '#A64D79',
        plum: '#5B2746',
        sage: '#DDE8DD',
        ink: '#23161D',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(91,39,70,0.10)',
      },
      backgroundImage: {
        bloom: 'radial-gradient(circle at top left, rgba(245,212,216,0.75), transparent 38%), radial-gradient(circle at top right, rgba(221,232,221,0.8), transparent 32%), linear-gradient(180deg, #fffaf9 0%, #fff6f4 100%)'
      }
    },
  },
  plugins: [],
}
export default config
