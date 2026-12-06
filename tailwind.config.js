/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'Outfit', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cyber: {
          bg: '#090B0A',
          surface: '#151A17',
          neon: '#FF6B6B',
          text: '#F5F7F4',
          muted: '#929B93',
          dark: '#090B0A',
        },
        obsidian: {
          950: '#090B0A',
          900: '#0F1311',
          850: '#151A17',
          800: '#1C221E',
          700: '#27302A',
          600: '#37423B',
        },
      },
      boxShadow: {
        'neon-sm': '0 0 15px -3px rgba(255, 107, 107, 0.25)',
        'neon-md': '0 0 30px -5px rgba(255, 107, 107, 0.3)',
        'subtle-glow': '0 0 40px -10px rgba(255, 107, 107, 0.18)',
        'emerald-glow': '0 0 35px -8px rgba(255, 107, 107, 0.25)',
        'inner-border': 'inset 0 1px 0 0 rgba(255, 107, 107, 0.12)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}