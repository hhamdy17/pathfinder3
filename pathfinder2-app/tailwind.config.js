/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10131C',
        paper: '#F7F5F0',
        card: '#FFFFFF',
        line: '#E7E3D8',
        brand: {
          50: '#EEF1FF',
          100: '#DCE2FF',
          400: '#6E7FFF',
          500: '#3D5AFE',
          600: '#2D44D9',
          700: '#1F31A8',
          900: '#141E6B',
        },
        teal: {
          50: '#EAFBF4',
          400: '#3FC79A',
          500: '#1FA67A',
          700: '#147A5A',
        },
        amber: {
          50: '#FDF6E8',
          400: '#E0A83D',
          500: '#C8901F',
        },
        coral: {
          50: '#FDEEEC',
          400: '#E8775E',
          500: '#D85A3D',
        },
        slate: {
          400: '#9C9788',
          500: '#7A7568',
          700: '#4A463C',
          900: '#252119',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,20,15,0.04), 0 1px 1px rgba(20,20,15,0.03)',
        lift: '0 8px 24px rgba(20,20,15,0.08)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
