module.exports = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{js,jsx,ts,tsx}',
    './src/components/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        game: {
          background: '#0B3D2E',
          table: '#14513D',
          gold: '#D4AF37',
          card: '#F8F5E9',
          red: '#C83E4D',
          surface: '#202A26',
          text: '#FFFFFF',
          muted: '#A7B8AE',
        },
      },
    },
  },
  plugins: [],
};