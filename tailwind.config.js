/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pinkTheme: {
          50: '#fff1f5',
          100: '#ffe4ed',
          200: '#fecddb',
          300: '#ffa8be',
          400: '#ff7597',
          500: '#ff4d79',
          600: '#ed1c53',
          700: '#c80f41',
          800: '#a71038',
          900: '#8c1134',
          bg: '#fff5f7',
          card: '#ffffff',
          display: '#fff0f3',
          button: '#ffb6c1',
          buttonHover: '#ff9dae',
          operator: '#ff7597',
          operatorHover: '#ff5c84'
        }
      },
      fontFamily: {
        cute: ['Quicksand', 'sans-serif']
      }
    },
  },
  plugins: [],
}
