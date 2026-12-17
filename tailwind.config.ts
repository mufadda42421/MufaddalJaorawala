import type { Config } from 'tailwindcss'
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { fontFamily: { sans: ['Kanit', 'sans-serif'] }, colors: { ink: '#0C0C0C', paper: '#D7E2EA', lime: '#D6FF62' } } },
  plugins: [],
} satisfies Config
