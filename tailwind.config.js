/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'magic-gradient': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f0f23 50%, #2d1b69 75%, #0f0f23 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { 
            boxShadow: '0 0 5px theme(colors.purple.500), 0 0 10px theme(colors.purple.500), 0 0 15px theme(colors.purple.500)' 
          },
          '100%': { 
            boxShadow: '0 0 10px theme(colors.amber.500), 0 0 20px theme(colors.amber.500), 0 0 30px theme(colors.amber.500)' 
          }
        }
      }
    },
  },
  plugins: [],
};