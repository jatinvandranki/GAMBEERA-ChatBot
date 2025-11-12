/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#1e1e1e',      // page background
        darkCard: '#252525',    // card/chat container
        darkAccent: '#2d2d2d',  // buttons, input hover
        textLight: '#e5e5e5',   // primary text
        textMuted: '#888'       // secondary text
      },
      animation: {
        'slide': 'slide 4s ease-in-out infinite',
      },
      keyframes: {
        slide: {
          '0%, 33%': { transform: 'translateY(0)' },
          '40%, 73%': { transform: 'translateY(-33.33%)' },
          '80%, 100%': { transform: 'translateY(-66.66%)' },
        }
      }
    },
  },
  plugins: [],
}
