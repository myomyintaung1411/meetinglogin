const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter var"', ...defaultTheme.fontFamily.sans],
      },
      keyframes: theme => ({
        fadeOut: {
          '0%': { backgroundColor: theme('colors.red.300') },
          '100%': { backgroundColor: theme('colors.transparent') },
        },
        fadefromTop: {
          '0%': {
            opacity: 0,
            transform: 'transform: translateY(-100%)'
          },
          '100%': {
            opacity: 1,
            transform: 'translateY(0%)'
          }
        },
      }),
      animation: {
        fade: 'fadeOut 5s ease-in-out',
        fadefromTop: 'fadefromTop 1s 0.2s ease both',
      },
    },
    
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/line-clamp'),
    require('@tailwindcss/aspect-ratio'),
  ],
}
