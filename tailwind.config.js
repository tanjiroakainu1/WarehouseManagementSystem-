/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      screens: {
        xs: '480px',
      },
      colors: {
        primary: {
          DEFAULT: '#f97316',
          dark: '#ea580c',
          darker: '#c2410c',
          light: '#ffedd5',
          soft: '#fed7aa',
        },
        sidebar: {
          DEFAULT: '#431407',
          hover: '#7c2d12',
          muted: '#9a3412',
        },
        candy: {
          orange: '#ff8c42',
          peach: '#ffb347',
          cream: '#fff7ed',
          coral: '#ff6b35',
          tangerine: '#ff9f1c',
          blush: '#ffe4cc',
        },
      },
      boxShadow: {
        candy: '0 10px 40px -10px rgba(249, 115, 22, 0.35)',
        'candy-lg': '0 20px 50px -15px rgba(234, 88, 12, 0.4)',
      },
      backgroundImage: {
        'candy-gradient': 'linear-gradient(135deg, #ff9f1c 0%, #ff6b35 45%, #f97316 100%)',
        'candy-sidebar': 'linear-gradient(180deg, #431407 0%, #7c2d12 55%, #9a3412 100%)',
        'candy-page': 'linear-gradient(180deg, #fff7ed 0%, #ffedd5 40%, #fff7ed 100%)',
      },
    },
  },
  plugins: [],
};
