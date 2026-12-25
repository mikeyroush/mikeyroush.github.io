/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Coffee theme (light mode)
        coffee: {
          light: '#F8F4E3',
          cream: '#E5DCC5',
          medium: '#C7B198',
          dark: '#85694F',
          accent: '#A47551',
          // Text-safe shades of the same browns (4.5:1 or better on light and cream)
          roast: '#85512C',
          mocha: '#6B5039',
          espresso: '#4A3423',
          rule: '#8A6E52',
        },
        // Bourbon theme (dark mode)
        bourbon: {
          darker: '#2A1B0A',
          dark: '#3C2A1A',
          medium: '#5E442F',
          amber: '#C67D30',
          glow: '#E8A95C',
          oak: '#DDBE97',
          rule: '#A07C58',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};