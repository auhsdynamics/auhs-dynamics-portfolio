/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        navy: { 950: '#000000', 900: '#0b0a09', 800: '#15130f', 700: '#221e16' },
        gold: { DEFAULT: '#d4af5f', light: '#f6da96', dark: '#966c2e' },
        electric: '#6096eb',
      },
      fontFamily: { sans: ['Poppins', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'ui-monospace', 'monospace'] },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg,#f6da96 0%,#d4af5f 45%,#966c2e 100%)',
      },
    },
  },
  plugins: [],
}
