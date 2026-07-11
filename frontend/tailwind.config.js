/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] },
      colors: { ink: '#020617', panel: '#0F172A' },
      boxShadow: {
        glow: '0 0 36px rgba(79,70,229,.25)',
        card: '0 24px 70px rgba(0,0,0,.32)',
      },
    },
  },
  plugins: [],
}
