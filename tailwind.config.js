/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          deep: '#BE185D',
          light: '#FFF5F7',
          50: '#FFF5F7',
          100: '#FCE7F3',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
          800: '#9D174D',
          900: '#831843',
        },
        teal: {
          deep: '#164E63',
          50: '#F0FDFA',
          100: '#CCFBF1',
          600: '#0D9488',
          700: '#0F766E',
          800: '#164E63',
          900: '#134E4A',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#F4E5B2',
          dark: '#B8962E',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        lato: ['Lato', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-romantic': 'linear-gradient(135deg, #FFF5F7 0%, #FFFFFF 50%, #FFF5F7 100%)',
        'gradient-hero': 'linear-gradient(180deg, #FFF5F7 0%, #FFFFFF 100%)',
      },
    },
  },
  plugins: [],
}
