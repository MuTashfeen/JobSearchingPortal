/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a1a1a',
          'bg-secondary': '#2a2a2a',
          text: '#ffffff',
          'text-secondary': '#a0a0a0',
          border: '#3a3a3a',
        },
      },
    },
  },
  plugins: [],
}