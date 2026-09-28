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
          DEFAULT: '#2B5B84', // Azul Cerúleo: confianza, pedagogía y estabilidad
          light: '#3D74A3',
          dark: '#1E4160',
          soft: '#EAF0F6',
          border: '#2B5B84',
        },
        secondary: {
          DEFAULT: '#FF8C42', // Naranja Mandarina: calidez y dinamismo lúdico
          light: '#FFA66B',
          dark: '#E06F26',
          soft: '#FFF3EB',
        },
        accent: {
          DEFAULT: '#38B000', // Verde Primavera: éxito, recompensas y superación
          light: '#48CA00',
          dark: '#2D8C00',
          soft: '#EBF8E6',
        },
        chalk: {
          DEFAULT: '#F8F9FA', // Blanco Tiza: reduce fatiga visual
          card: '#FFFFFF',
          border: '#D0DBE5',
          darkBorder: '#2B5B84',
          ink: '#1E293B',
          muted: '#64748B',
        },
      },
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'], // Display y entorno infantil
        inter: ['Inter', 'sans-serif'],         // Dashboard para padres/docentes
        sans: ['Quicksand', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'sokra-sm': '0 2px 0 #1E3A56',
        'sokra': '0 4px 0 #1E3A56',
        'sokra-lg': '0 6px 0 #1E3A56',
        'sokra-xl': '0 8px 0 #1E3A56',
        'sokra-orange': '0 4px 0 #D96016',
        'sokra-green': '0 4px 0 #2D8C00',
        'push-talk': '0 6px 0 #D96016, 0 14px 25px rgba(255, 140, 66, 0.35)',
        'push-talk-active': '0 2px 0 #D96016, 0 4px 10px rgba(255, 140, 66, 0.2)',
      },
      animation: {
        'wiggle': 'wiggle 1.2s ease-in-out infinite',
        'breathe': 'breathe 3s ease-in-out infinite',
        'float-slow': 'floatSlow 3.5s ease-in-out infinite',
        'pulse-ring': 'pulseRing 1.8s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '50%': { transform: 'scale(1.18)', opacity: '0.2' },
          '100%': { transform: 'scale(0.95)', opacity: '0.8' },
        },
      }
    },
  },
  plugins: [],
}
