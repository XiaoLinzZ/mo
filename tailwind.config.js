/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ins: {
          bg: '#fef7f9',
          surface: '#ffffff',
          muted: '#fff1f5',
          border: '#fce7f3',
          text: '#262626',
          sub: '#9d8189',
          accent: '#f472b6',
        },
        bubble: {
          bg: '#fef7f9',
          sent: '#fce7f3',
          received: '#ffffff',
        },
        weibo: {
          brand: '#ff8200',
        },
      }
    },
  },
  plugins: [],
}
