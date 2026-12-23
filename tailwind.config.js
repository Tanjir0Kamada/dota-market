/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#050505',
        darkRed: '#3a0000',
        mainRed: '#990000',
        brightRed: '#d40000',
        orange: '#ff9900',
        gold: '#ffcc00',
        panelRed: '#990000',
        inputRed: '#bd0000'
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};