/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#ff00ff',
        'neon-blue': '#00ffff',
        'neon-purple': '#9d00ff',
        'dark-bg': '#0a0a14',
        'dark-card': '#121220',
        'dark-border': '#252540',
      },
      boxShadow: {
        'neon-pink': '0 0 15px #ff00ff',
        'neon-blue': '0 0 15px #00ffff',
        'neon-purple': '0 0 15px #9d00ff',
        'neon-pink-inset': 'inset 0 0 15px #ff00ff',
        'neon-blue-inset': 'inset 0 0 15px #00ffff',
        'neon-purple-inset': 'inset 0 0 15px #9d00ff',
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { boxShadow: '0 0 15px #ff00ff' },
          '50%': { boxShadow: '0 0 30px #ff00ff, 0 0 45px #9d00ff' },
        },
        'glow': {
          'from': { textShadow: '0 0 5px #fff, 0 0 10px #fff, 0 0 15px #9d00ff, 0 0 20px #9d00ff' },
          'to': { textShadow: '0 0 10px #fff, 0 0 20px #fff, 0 0 30px #ff00ff, 0 0 40px #ff00ff' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}