# DD2 Partners Webapp

## Overview
A Next.js web application for DD2 Partners with TypeScript and Tailwind CSS styling. The site features animations, custom cursor, and interactive components.

## Project Structure
- `/src/app` - Next.js App Router pages
- `/src/components` - React components (Hero, Navbar, Footer, etc.)
- `/src/hooks` - Custom React hooks (useCountUp, useMagnetic, etc.)
- `/src/data` - Static data files
- `/src/types` - TypeScript type definitions
- `/public` - Static assets

## Tech Stack
- Next.js 15 with App Router
- React 19
- TypeScript 5.7
- Tailwind CSS 3.4
- Static export configuration

## Development
```bash
npm run dev    # Start dev server on port 5000
npm run build  # Build for production (static export)
npm run lint   # Run ESLint
```

## Deployment
Configured for static site export. Build generates static files in the `out` directory.
