/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        craft: {
          black: '#0f0f0f',
          panel: '#1a1a1a',
          orange: '#f97316',
          line: '#374151',
          text: '#f9fafb',
          muted: '#9ca3af',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 28px rgba(249, 115, 22, 0.24)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.52' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'fade-up': 'fade-up 420ms ease-out both',
        'soft-pulse': 'soft-pulse 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
