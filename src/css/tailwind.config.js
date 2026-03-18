module.exports = {
  purge: ['./src/**/*.{html,js}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        green: {
          light: '#A8E6CF',
          DEFAULT: '#5CDB95',
          dark: '#379683',
        },
        blue: {
          light: '#DCE1E3',
          DEFAULT: '#2C3E50',
        },
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}