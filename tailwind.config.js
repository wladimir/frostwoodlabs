/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',
  content: [
    "./index.html",
    "./404.html",
    "./about/index.html",
    "./terms/index.html",
    "./privacy/index.html",
    "./assets/site.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        zinc: {
          950: '#0b0b0c'
        }
      }
    }
  }
};
