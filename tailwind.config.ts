import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/pages/**/*.{vue,js,ts}',
    './app/layouts/**/*.{vue,js,ts}',
    './app/app.vue'
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#232323',
        charcoal2: '#151515',
        brass: {
          DEFAULT: '#9c6b2e',
          hover: '#7e5824',
          light: '#e4c89a'
        },
        bg: '#f5f1ea',
        surface: '#ffffff',
        ink: {
          DEFAULT: '#24211d',
          muted: '#4a463f'
        },
        line: '#ddd5c6'
      },
      fontFamily: {
        heading: ['"Zilla Slab"', 'serif'],
        body: ['"Work Sans"', 'sans-serif']
      },
      keyframes: {
        'pulse-brass': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(156, 107, 46, 0.45)' },
          '50%': { boxShadow: '0 0 0 8px rgba(156, 107, 46, 0)' }
        }
      },
      animation: {
        'pulse-brass': 'pulse-brass 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
