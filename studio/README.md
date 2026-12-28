# ORIGIN — React + TypeScript + R3F + GSAP Studio

Modern modular Vite + React 18 + TypeScript project scaffolded from our verified Context7 and Firecrawl research notes.

## Stack

- **React 18 + TypeScript + Vite**
- **`@react-three/fiber` v8** (`dpr={[1, 2]}`, delta-clamped `useFrame`)
- **`gsap`** (`gsap.timeline()` act labels & seekable choreography)
- **`zustand`** (`subscribeWithSelector` transient subscriptions for zero-re-render 60fps scrubber sync)
- **Web Audio API** (`CinematicAudioEngine` with sub-bass act booms, stereo convolver reverb, detuned analog pads)

## Quick Start

```bash
cd studio
npm install
npm run dev
```

For the zero-install, full-shader 5-act animated cinema film, open `../cinema.html` (or preview directly in Canvas).
