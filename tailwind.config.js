/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F1',
        blush: '#F7ECE9',
        stone: '#EDE5DC',
        burgundy: {
          DEFAULT: '#6D1D34',
          deep: '#541427',
          soft: '#8A304A',
        },
        amber: {
          DEFAULT: '#C88A2E',
          ink: '#875A18',
        },
        espresso: '#1F1816',
        slatewarm: '#5C514E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        kicker: '0.18em',
      },
      boxShadow: {
        editorial: '0 24px 60px -24px rgba(31, 24, 22, 0.12)',
        soft: '0 12px 32px -12px rgba(109, 29, 52, 0.10)',
      },
    },
  },
  plugins: [],
};
