/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f7f6',
          100: '#e3e7e3',
          200: '#c7cfc7',
          300: '#a3b0a3',
          400: '#7d8f7d',
          500: '#5f7261',
          600: '#4a594c',
          700: '#3c483d',
          800: '#323a33',
          900: '#2b312c',
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#D4AF37',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        ivory: {
          50: '#fefdfb',
          100: '#fef9f1',
          200: '#fdf4e3',
          300: '#fcefd5',
          400: '#fae9c7',
          500: '#f8e4b9',
          600: '#f6dfab',
          700: '#f4da9d',
          800: '#f2d58f',
          900: '#f0d081',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
