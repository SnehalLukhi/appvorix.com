/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Near-black ink with a faint green undertone
        ink: { DEFAULT: '#172b35', 800: '#1f3a45', 700: '#172b35', 500: '#5a7380', 300: '#a3b9c2', 200: '#d3e3ea', 100: '#dde9ee', 50: '#eaf3f6' },
        // Deep forest green: primary brand surface
        forest: { DEFAULT: '#163b45', 950: '#0e2830', 900: '#112f38', 800: '#163b45', 700: '#1f5260', 600: '#2a6676', 500: '#2f7490', 300: '#9cc4d3', 200: '#c9dfe7', 100: '#eaf3f6', 50: '#f3f8fa' },
        // Warm sand surfaces
        sand: { DEFAULT: '#ffffff', 50: '#ffffff', 100: '#eaf3f6', 200: '#eaf3f6', 300: '#b9d0da' },
        // Fresh chartreuse accent
        lime: { DEFAULT: '#8fc1d4', deep: '#2a6a85', soft: '#eaf3f6', mid: '#8fc1d4' },
        // The one small highlight
        tangerine: { DEFAULT: '#2f7491', deep: '#2a6a85', soft: '#eaf3f6', mid: '#9ccbdc' },
        // Service tones (kept in the same earthy family)
        teal: { DEFAULT: '#3b82a0', deep: '#2a6a85', soft: '#eaf3f6', mid: '#9ccbdc' },
        moss: { DEFAULT: '#4a93ad', deep: '#2a6676', soft: '#eaf3f6', mid: '#a7cddb' },
        ochre: { DEFAULT: '#2a6a85', deep: '#2a6676', soft: '#eaf3f6', mid: '#9ccbdc' },
      },
      fontFamily: {
        sans: ['Onest', 'system-ui', 'sans-serif'],
        display: ['"Familjen Grotesk"', 'Onest', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '1.25rem', '5xl': '1.5rem', '6xl': '1.75rem' },
      boxShadow: {
        soft: '0 0 0 1px rgba(22,59,69,0.16)',
        lift: '0 24px 48px -22px rgba(22,59,69,0.4)',
        phone: '0 40px 70px -30px rgba(14,40,48,0.6)',
        tab: '6px 6px 0 0 #163b45',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '.25' } },
        rise: { '0%': { transform: 'translateY(6px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        blink: 'blink 1.6s ease-in-out infinite',
        rise: 'rise 0.5s ease-out both',
      },
    },
  },
  plugins: [],
}
