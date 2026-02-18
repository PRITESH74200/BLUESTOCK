/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#190482',
          indigo: '#414BEA',
        },
        accent: {
          blue: '#525CEB',
        },
        soft: {
          purple: '#7752FE',
        },
        success: '#3AC47D',
        alert: '#F05537',
        background: '#F6F5F5',
        muted: '#3D3B40',
        border: '#D9E2FF',
      },
      borderRadius: {
        'fintech': '16px',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
