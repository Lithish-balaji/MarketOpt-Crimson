/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        offwhite: {
          50: '#FBFBF9',
          100: '#F4F2EF', // 60% Main off-white base
          200: '#E8E5DF',
          300: '#D5D1C7',
          400: '#AFA99B',
        },
        charcoal: {
          950: '#141414',
          900: '#1F1F1F',
          800: '#242424', // 30% Charcoal Black
          700: '#2F2F2F',
          600: '#3D3D3D',
          500: '#5A5A5A',
        },
        crimson: {
          900: '#7E1322',
          800: '#9B1B2D',
          700: '#B82035', // 10% Crimson Red
          600: '#D32F45',
          500: '#E6475C',
          100: '#FCECEE',
          50: '#FFF5F6',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
