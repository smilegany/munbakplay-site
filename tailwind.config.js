/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // MunbakPlay Brand Colors
        primary: {
          yellow: '#FFFF00',
          'bright-yellow': '#F7FF00',
          'yellow-green': '#E8FF00',
        },
        secondary: {
          blue: '#0066FF',
          'dark-blue': '#003399',
          'light-blue': '#66B3FF',
        },
        neutral: {
          white: '#FFFFFF',
          'light-gray': '#F5F5F5',
          gray: '#CCCCCC',
          'dark-gray': '#666666',
          black: '#000000',
        },
        accent: {
          green: '#00CC66',
          red: '#FF3333',
          orange: '#FF6600',
        }
      },
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        'h1': ['3.5rem', { lineHeight: '1.1', fontWeight: '900' }],
        'h2': ['2.5rem', { lineHeight: '1.2', fontWeight: '800' }],
        'h3': ['1.875rem', { lineHeight: '1.3', fontWeight: '700' }],
        'h4': ['1.5rem', { lineHeight: '1.4', fontWeight: '600' }],
      },
      borderRadius: {
        'card': '12px',
        'button': '6px',
        'image': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px rgba(0, 0, 0, 0.1)',
      },
      screens: {
        'mobile': '320px',
        'tablet': '768px',
        'desktop': '1024px',
        'wide': '1440px',
      }
    },
  },
  plugins: [],
}