/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ruby: {
          950: '#160307',
          900: '#22060C',
          850: '#26050C',
          800: '#3B0814',
          700: '#5C0B1D',
          600: '#9E0E26',
          500: '#C91835',
          400: '#E53E59',
        },
        silver: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'silver-top': 'inset 0 1px 0 rgba(255, 255, 255, 0.18)',
        'ruby-glow': '0 20px 50px -12px rgba(22, 3, 7, 0.85)',
        'silver-halo': '0 0 40px rgba(241, 245, 249, 0.14)',
      },
    },
  },
  plugins: [],
};
