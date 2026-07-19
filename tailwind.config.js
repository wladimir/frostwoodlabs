/** @type {import('tailwindcss').Config} */
module.exports = {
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
        'neo-white': '#ffffff',
        'neo-black': '#1f2937',
        'neo-yellow': '#fcd34d',
        'neo-blue': '#60a5fa',
        'neo-pink': '#f87171',
        'neo-green': '#86efac',
        'neo-bg': '#f8fafc'
      },
      boxShadow: {
        'neo': '3px 3px 0px 0px #d1d5db',
        'neo-sm': '2px 2px 0px 0px #d1d5db',
        'neo-lg': '4px 4px 0px 0px #d1d5db'
      }
    }
  }
};
