/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230, 20%, 10%)',
        surface: 'hsl(230, 20%, 15%)',
        primary: 'hsl(240, 80%, 40%)',
        accent: 'hsl(170, 80%, 40%)',
        success: 'hsl(130, 60%, 50%)',
        error: 'hsl(10, 80%, 50%)',
        'text-primary': 'hsl(0, 0%, 90%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'sm': '5px',
        'md': '10px',
        'lg': '18px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(240, 80%, 40%, 0.08)',
        'modal': '0 32px 64px hsla(240, 80%, 40%, 0.2)',
      },
    },
  },
  plugins: [],
}