
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        fw: {
          black: '#000000',
          dark: '#0a0a0a',
          darker: '#050505',
          red: '#8B0000',
          white: '#FFFFFF',
          gold: '#D4AF37',
        }
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
