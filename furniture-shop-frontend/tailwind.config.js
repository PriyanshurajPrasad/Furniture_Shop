/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fefaf7',
          100: '#fdf6f0',
          200: '#f8e6d5',
          300: '#f1d1b0',
          400: '#e8b684',
          500: '#dd9a5a',
          600: '#d17f3c',
          700: '#c0662f',
          800: '#9e5428',
          900: '#824624',
        },
        wood: {
          50: '#fdf8f3',
          100: '#f9f1e8',
          200: '#f3e2cc',
          300: '#ebcfab',
          400: '#e0b87f',
          500: '#d4a058',
          600: '#c78a42',
          700: '#a67238',
          800: '#875e31',
          900: '#704e2a',
        }
      },
      fontFamily: {
        'furniture': ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
