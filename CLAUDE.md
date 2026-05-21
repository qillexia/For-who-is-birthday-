# CLAUDE.md — Project Instructions

## Quick Reference
- **Run dev:** `npm run dev`
- **Build:** `npm run build`
- **Stack:** Next.js 16 + Tailwind CSS v4 + Framer Motion + TypeScript

## Key Rules
1. All components must use `"use client"` directive (Framer Motion requires client-side rendering)
2. Use `@import "tailwindcss"` syntax (Tailwind v4), NOT `@tailwind base/components/utilities`
3. Use `AnimatePresence mode="wait"` for phase transitions — never render multiple phases simultaneously
4. Photos are in `/public/image/`, music in `/public/music/` — use Next.js `<Image>` component for photos
5. Dynamic import `react-confetti` to avoid SSR hydration errors
6. Mobile-first: design for 375px width first, then scale up
7. Keep the "Celestial Noir" aesthetic: dark backgrounds, rose/violet/amber accents, glassmorphism, film grain noise overlay

## File Editing Guide
- **Add new phase:** Create in `src/components/phases/`, add to `page.tsx` switch, increment `Phase` type union
- **Change passcode:** Edit `PASSCODE` constant in `CipherGate.tsx`
- **Edit love letter:** Edit `LETTER` constant in `GrandFinale.tsx`
- **Edit reasons:** Edit `REASONS` array in `TheWhy.tsx`
- **Change photos:** Edit `MEMORIES` array in `MemoryGallery.tsx` (paths relative to `/public/`)
- **Change music:** Replace file in `/public/music/` and update path in `GrandFinale.tsx`
- **Change name:** Search "Sayang" across `CinematicBoot.tsx` and `GrandFinale.tsx`

## Design Tokens (in globals.css)
- Fonts: `--font-inter`, `--font-playfair`, `--font-space`
- Glass: `.glass` class (blur + border + background)
- Gradients: `.text-gradient-rose`, `.text-gradient-gold`
- Noise: `.noise-overlay` (add to any phase for film grain texture)
