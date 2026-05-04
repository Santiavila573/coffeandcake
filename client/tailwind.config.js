/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brown: {
          50:  '#fdf6ec',
          100: '#f0e0c8',
          200: '#e0c09a',
          300: '#c4885a',
          400: '#a8693e',
          500: '#7b4a2d',
          600: '#5e3621',
          700: '#4a2a18',
          800: '#3b1f0e',
          900: '#2d1a0e',
          950: '#1a0e07',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Playfair Display', 'Georgia', 'serif'],
        fraunces: ['Fraunces', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up':   'fadeUp .6s ease both',
        'fade-in':   'fadeIn .5s ease both',
        'float':     'float 3s ease-in-out infinite',
        'spin-slow': 'spin 25s linear infinite',
        'marquee':   'marquee 35s linear infinite',
        'shimmer':   'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition:  '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
