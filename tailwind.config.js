/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: '#0E1A1C',
        brass: '#C98C3F',
        brassDark: '#8A5E28',
        aether: '#34D3C9',
        aetherDark: '#15807A',
      },
      fontFamily: {
        display: ['Cinzel Decorative','Cinzel','serif'],
        ui: ['Inter','system-ui','sans-serif'],
      },
      boxShadow: {
        'inner-emerald': 'inset 0 0 0 1px rgba(16,185,129,0.15)'
      }
    },
  },
  plugins: [],
}
