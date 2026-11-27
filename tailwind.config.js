/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#F05A28',
          dark: '#283538',
          black: '#111315',
          gray: '#F4F5F6',
          border: '#E2E8F0',
        }
      }
    },
  },
  plugins: [],
}
