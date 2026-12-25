# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands
- `npm install` - Install all dependencies
- `npm run dev` - Start local development server with HMR
- `npm run build` - Build production-ready site
- `npm run preview` - Preview the production build locally

## Project Structure
- `/src/components/` - One file per page section, plus `DrinkSwitch` and `ProjectNote`
- `/src/data/` - Content: work history, skills, projects
- `/src/layouts/BaseLayout.astro` - Head tags, and the inline script that picks the theme before first paint
- `/src/scripts/` - Theme switch and the Konami code treasure hunt
- `/src/styles/global.css` - Theme colors, type and shared styles
- `/src/assets/images/` - Images in use (resized by the build). `/src/assets/archive/` is not published

## Style
- Plain CSS with variables: shared rules in `global.css`, the rest scoped in each component. No CSS or UI framework
- Two typefaces: Hepta Slab for headings, Libre Franklin for text. Both are self-hosted
- No emoji, cards, pills or icon circles. Real screenshots and photos carry the color
- Project descriptions must match each repository's README
- He goes by Michael; "mikey" appears only in addresses and handles

## Special Features
- **Coffee and bourbon**: the light and dark themes. Coffee from 5:00 to 17:00 in the visitor's time, bourbon otherwise, until they choose
- **Pour**: switching themes fills the page from the bottom up (View Transitions, off for reduced motion)
- **Easter egg**: Konami code (up up down down left right left right B A) hides 15 items to collect
