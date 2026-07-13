/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: '#0A0710',
        cyan: '#2EE6D6',
        magenta: '#E94BD4',
        purple: '#6B5FB0',
        purpleDark: '#3A2E5C',
        gold: '#C9A24D'
      },
      fontFamily: {
        'cinzel': ['"Cinzel Decorative"', 'serif'],
        'cormorant': ['"Cormorant Garamond"', 'serif'],
        'space': ['"Space Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
