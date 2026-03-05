/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        v3: {
          navy: '#0B1C3D', // Azul Marinho Principal
          orange: '#FF6B00', // Laranja Destaque
          light: '#F8F9FA',
          gray: '#E5E7EB',
          text: '#1F2937'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
