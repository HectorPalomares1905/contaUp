/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#166091',
          green: '#6a884f',
          dark: '#0A0A0A',
          muted: '#6B7280',
        },
        sky: { 500: '#166091', 400: '#166091', 600: '#12547a' },
        emerald: { 500: '#6a884f', 400: '#6a884f', 600: '#587a42' },
      },
    },
  },
  plugins: [],
}
