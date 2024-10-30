/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'selector',
  theme: {
    extend: {
      animation: {
        ['infinite-left-slider']: 'infiniteLeftSlider 60s linear infinite',
        ['infinite-right-slider']: 'infiniteRightSlider 60s linear infinite',
        ['infinite-timer']:'timer 1s linear infinite'
      },
      keyframes: {
        infiniteLeftSlider: {
          "0%": { transform: "translateX(0)" },
          "100%": {
            transform: "translateX(calc(-329px*10))",
          },
        },
        infiniteRightSlider: {
          "0%": { transform: "translateX(calc(-329px*10))" },
          "100%": {
            transform: "translateX(0)",
          },
        },
        timer: {
          "0%": { transform: "scale(1)" },
          "35%": { transform: "scale(1.7)" },
          "70%": { transform: "scale(1)" },
          "100%": { transform: "scale(1)" },
        }
      },
      colors: {
        bgColor: "var(--bgColor)",
        textColor: "var(--textColor)"
      }
    },
  },
  plugins: [],
}