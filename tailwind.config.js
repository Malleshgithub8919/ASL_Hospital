/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#103B65',
          800: '#13315C',
        },
        medical: {
          teal: '#087F8C',
          tealDark: '#066770',
        },
        clinical: {
          blue: '#F4F8FB',
          grey: '#F8FAFC',
          aqua: '#E0F2FE',
          lightTeal: '#CCFBF1',
        },
        emergency: '#B91C1C',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        control: '8px',
        card: '12px',
        panel: '16px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11, 37, 69, 0.08)',
      },
    },
  },
  plugins: [],
}
