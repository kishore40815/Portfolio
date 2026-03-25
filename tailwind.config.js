/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      },
      colors: {
        ink: '#0d1117',
        moon: '#f4f7ff',
        cyan: '#2dd4bf',
        cobalt: '#0ea5e9',
      },
      boxShadow: {
        glass: '0 10px 50px rgba(5, 10, 20, 0.25)',
        neo: '12px 12px 24px #cfd5e2, -12px -12px 24px #ffffff',
        'neo-dark': '12px 12px 24px #080b10, -12px -12px 24px #121824',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(45, 212, 191, 0.3)' },
          '50%': { boxShadow: '0 0 0 16px rgba(45, 212, 191, 0)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        pulseGlow: 'pulseGlow 2.6s ease-in-out infinite',
        gradientShift: 'gradientShift 10s ease infinite',
      },
    },
  },
  plugins: [],
};
