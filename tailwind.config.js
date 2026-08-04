/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EAF2FB',
          100: '#D4E5F7',
          200: '#AECCEF',
          300: '#7FA8DF',
          400: '#4F85C9',
          500: '#0A66C2',
          600: '#0958A8',
          700: '#074885',
          800: '#05365F',
          900: '#032036',
        },
        ink: '#111827',
        sub: '#6B7280',
        line: '#E5E7EB',
        surface: '#F8F9FA',
      },
      borderRadius: {
        DEFAULT: '12px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgba(17,24,39,0.04), 0 1px 3px 0 rgba(17,24,39,0.06)',
        card: '0 1px 2px 0 rgba(17,24,39,0.04), 0 4px 12px -2px rgba(17,24,39,0.06)',
        pop: '0 10px 30px -8px rgba(17,24,39,0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};
