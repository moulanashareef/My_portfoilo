/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5d9e2',
          300: '#b0b7c6',
          400: '#848fa6',
          500: '#67718b',
          600: '#525a72',
          700: '#43495d',
          800: '#3a3f4f',
          900: '#1a1d28',
          950: '#0c0e15',
        },
        brand: {
          50: '#eefcf6',
          100: '#d6f7e9',
          200: '#b0eed5',
          300: '#7bdeba',
          400: '#42c598',
          500: '#1fa87c',
          600: '#128764',
          700: '#0f6c52',
          800: '#105643',
          900: '#0e4738',
          950: '#022a20',
        },
        accent: {
          50: '#fff8eb',
          100: '#feebc6',
          200: '#fdd789',
          300: '#fcbd4e',
          400: '#faa324',
          500: '#e9861a',
          600: '#cc6612',
          700: '#a74813',
          800: '#883a16',
          900: '#703014',
          950: '#401707',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'float': 'float 6s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
