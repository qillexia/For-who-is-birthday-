# AGENTS.md — Suprise Yayang (Birthday Surprise App)

## Project Overview
A multi-phase, cinematic single-page birthday surprise web app built with Next.js, Tailwind CSS v4, and Framer Motion. The app guides the user through 6 immersive phases — from a locked passcode gate to a grand finale with confetti, music, and a typewriter love letter.

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"` syntax, via `@tailwindcss/postcss`)
- **Animation:** Framer Motion v12
- **Effects:** react-confetti, custom typewriter implementation
- **Fonts:** Google Fonts — Inter (UI), Playfair Display (editorial), Space Mono (tech/cipher)
- **Language:** TypeScript (strict)

## Architecture

### Directory Structure
```
src/
├── app/
│   ├── globals.css        # Design system, keyframes, utilities
│   ├── layout.tsx         # Root layout with font imports
│   └── page.tsx           # Main orchestrator (phase state machine)
├── components/
│   ├── Particles.tsx      # Reusable floating particle background
│   └── phases/
│       ├── CipherGate.tsx       # Phase 1: Passcode lock
│       ├── CinematicBoot.tsx    # Phase 2: Name reveal animation
│       ├── TheWhy.tsx           # Phase 3: "Why I Love You" cards
│       ├── MemoryGallery.tsx    # Phase 4: Bento photo grid
│       ├── InteractivePrompt.tsx # Phase 5: Aurora orb portal
│       └── GrandFinale.tsx      # Phase 6: Letter + confetti + music
public/
├── image/                 # Real photos (14 JPGs)
└── music/                 # Background music (LANY - Cowboy in LA)
```

### Design Language: "Celestial Noir"
- **Background:** Near-black (#050510) with radial gradient accents
- **Color palette:** Rose (#f43f5e), Violet (#a855f7), Amber (#fbbf24)
- **Glass effects:** `rgba(255,255,255,0.04)` + `backdrop-filter: blur(24px)`
- **Noise overlay:** SVG-based film grain texture at 3.5% opacity
- **Typography:** Playfair Display italic for headings, Inter for body, Space Mono for labels

### State Management
Phase transitions are managed via a single `useState<Phase>` (0–5) in `page.tsx`. Each phase component receives an `onComplete` callback to advance. `AnimatePresence mode="wait"` handles crossfade transitions.

## Conventions

### Component Pattern
- All phase components are `"use client"` with Framer Motion
- Each phase is self-contained with its own animations, data, and layout
- Props: `{ onUnlock/onComplete: () => void }` (except GrandFinale which is terminal)
- Phase components handle their own background effects via `<Particles />` + radial gradients

### CSS Conventions
- Use Tailwind utility classes as primary styling method
- Custom utilities in `globals.css`: `.glass`, `.text-gradient-rose`, `.text-gradient-gold`, `.font-playfair`, `.font-space`
- Inline `style={{}}` for dynamic/complex values (gradients, shadows, rgba colors)
- All keyframe animations defined in `globals.css`

### Animation Guidelines
- Use Framer Motion `motion.*` components for all animations
- Page transitions: `initial={{ opacity: 0 }}`, `animate={{ opacity: 1 }}`, `exit={{ opacity: 0 }}`
- Stagger children with incremental `delay` values
- Use cubic-bezier ease `[0.22, 1, 0.36, 1]` for premium feel
- Avoid CSS `transition` for layout animations — use Framer Motion instead

### Important Notes
- **Passcode:** Hidden in env (birthday in DDMMYY)
- **Music autoplay** relies on Phase 5 tap (user gesture requirement)
- **Next.js Image** component used for photos — images served from `/public/image/`
- **react-confetti** loaded via `dynamic()` import to avoid SSR issues
- **Mobile-first** design — test on small viewports first
