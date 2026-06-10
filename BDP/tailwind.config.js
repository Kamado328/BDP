/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js}",
    "./index.html",
    "./admin/*.html",
    "./pages/*.html",
    "./components/*.html"
  ],
  theme: {
    extend: {
      colors: {
        'banca-primary': '#1a1a1a',
        'banca-secondary': '#facc15',
        'banca-accent': '#dc2626',
        'banca-success': '#22c55e',
        'banca-warning': '#f59e0b',
        'banca-error': '#dc2626',
        // Geek/Neon colors
        'neon-pink': '#ff00ff',
        'neon-blue': '#00ffff',
        'neon-green': '#00ff00',
        'neon-purple': '#9d00ff',
        'neon-orange': '#ff6600',
        'cyber-black': '#0a0a0a',
        'cyber-dark': '#1a1a2e',
        'cyber-purple': '#16213e',
        'matrix-green': '#00ff41',
        'retro-red': '#ff0040',
        'arcade-yellow': '#ffcc00',
        'pixel-blue': '#4a90e2',
        'comic-red': '#ff0000',
        'comic-blue': '#0066ff'
      },
      fontFamily: {
        'comic': ['"Comic Sans MS"', '"Chalkboard SE"', 'cursive'],
        'geek': ['"Courier New"', '"Fira Code"', 'monospace'],
        'pixel': ['"Press Start 2P"', '"VT323"', 'monospace'],
        'sci-fi': ['"Orbitron"', '"Rajdhani"', 'sans-serif'],
        'retro': ['"Bangers"', '"Bangers"', 'cursive']
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glitch': 'glitch 1s linear infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'pixel-bounce': 'pixelBounce 0.5s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        glitch: {
          '2%, 64%': { transform: 'translate(2px,0) skew(0deg)' },
          '4%, 60%': { transform: 'translate(-2px,0) skew(0deg)' },
          '62%': { transform: 'translate(0,0) skew(5deg)' }
        },
        neonPulse: {
          '0%, 100%': { 
            boxShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 20px currentColor',
            textShadow: '0 0 5px currentColor, 0 0 10px currentColor'
          },
          '50%': { 
            boxShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 40px currentColor',
            textShadow: '0 0 10px currentColor, 0 0 20px currentColor'
          }
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' }
        },
        pixelBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        },
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' }
        }
      },
      backgroundImage: {
        'comic-pattern': 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23facc15\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")',
        'pixel-pattern': 'url("data:image/svg+xml,%3Csvg width=\'8\' height=\'8\' viewBox=\'0 0 8 8\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%2300ff41\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 0h8v8H0z\'/%3E%3C/g%3E%3C/svg%3E")',
        'cyber-grid': 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
        'retro-gradient': 'linear-gradient(135deg, #ff0040 0%, #ff6600 25%, #ffcc00 50%, #00ff41 75%, #00ffff 100%)'
      },
      backgroundSize: {
        'cyber': '20px 20px'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
  ],
}
