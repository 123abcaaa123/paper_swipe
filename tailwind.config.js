/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
        academic: {
          blue: '#1e40af',
          navy: '#1e3a8a',
          slate: '#334155',
        }
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'bubble-up': 'bubbleUp 2s ease-out forwards',
        'sway': 'sway 1s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bubbleUp: {
          '0%': { 
            transform: 'translateY(0) scale(0)',
            opacity: '0'
          },
          '10%': {
            transform: 'translateY(-20px) scale(1)',
            opacity: '1'
          },
          '90%': {
            transform: 'translateY(-100px) scale(1.1)',
            opacity: '0.8'
          },
          '100%': {
            transform: 'translateY(-120px) scale(0.8)',
            opacity: '0'
          }
        },
        sway: {
          '0%, 100%': {
            transform: 'translateX(0) rotate(0deg)'
          },
          '25%': {
            transform: 'translateX(-8px) rotate(-8deg)'
          },
          '75%': {
            transform: 'translateX(8px) rotate(8deg)'
          }
        }
      }
    },
  },
  plugins: [],
}