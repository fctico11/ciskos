/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        fontFamily: {
          sans: ['Satoshi', 'sans-serif'],

        },
        colors: {
          brand: {
            50: '#f5f2ff',
            100: '#ece4ff',
            400: '#7c5cff',
            500: '#5e3aff',
            600: '#4a2ce0',
            800: '#551b7e',
            900: '#1e0033',
            950: '#12001a',
          },
        },
      },
    },
    plugins: [],
  }


