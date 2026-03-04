/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0a0a',
        iron: '#1a1715',
        ash: '#f6f3ee',
        bone: '#f0ece4',
        rune: '#8a7c6f',
        ember: '#c07a3a',
        mist: '#d7d0c6'
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Source Sans 3', 'sans-serif']
      },
      boxShadow: {
        forge: '0 20px 60px rgba(10, 10, 10, 0.25)'
      }
    }
  },
  plugins: []
};
