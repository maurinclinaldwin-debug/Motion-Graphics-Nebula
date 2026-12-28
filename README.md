# Motion Graphics Nebula

An interactive 3D WebGL motion graphics experience built with **Three.js**, **custom GLSL shaders**, **divergence-free curl-like particle advection**, **instanced kinetic geometry**, and a **Web Audio API** cosmic ambient synthesizer.

## Highlights

- **Domain-Warped Nebula Sky Dome** — Custom GLSL fragment shader using two-level Inigo Quilez domain warping (`q = fbm(p)`, `r = fbm(p + w*q)`) with a 27.5° octave rotation matrix to eliminate grid artifacts.
- **Volumetric Particle Core (6,500 additive sprites)** — Spiral-arm `THREE.Points` cloud with inscribed-circle soft falloff (`pow(max(1.0 - 2.0 * d, 0.0), 3.0)`), `depthWrite: false`, and NaN-safe math for crisp glow with zero square sprite edges.
- **Deep Spectral Starfield (3,500 stars)** — Multi-spectral twinkling point cloud with perspective size attenuation.
- **Kinetic Astrolabe & Instanced Shards** — Counter-rotating glowing torus rings plus **180 orbiting octahedral nodes rendered in a single `THREE.InstancedMesh` draw call**.
- **Pulsing Plasma Singularity** — Vertex-displaced icosahedron core with Fresnel rim shading and a procedural offscreen-canvas halo sprite (zero external texture fetches).
- **Audio-Reactive Cosmic Synth** — Optional built-in Web Audio API ambient pad (zero external audio files) with real-time FFT low/mid/high shader modulation.
- **Smooth Camera Choreography** — Three modes: **Drift** (autonomous orbit + damped pointer parallax), **Orbit** (manual drag/zoom inspection), and **Warp** (dynamic FOV stretch flythrough).

## Controls

| Input | Action |
| :--- | :--- |
| **Drag** | Orbit camera (switches to Orbit mode) |
| **Scroll** | Zoom in / out |
| **Space** | Trigger radial shockwave **Pulse Burst** |
| **H** | Toggle HUD visibility |
| **1 / 2 / 3** | Switch Camera Mode (Drift / Orbit / Warp) |

## Palettes

- **Core** — Deep cosmic indigo, electric cyan, magenta, solar gold
- **Solar** — Obsidian, molten amber, crimson, pale gold
- **Aurora** — Midnight teal, emerald cyan, ultraviolet, ice
- **Quasar** — Royal violet, hot rose, neon blue, pearl

## Running Locally

Because `index.html` is fully self-contained (loads Three.js r128 from cdnjs with zero external textures or audio files), simply open `index.html` in any modern WebGL browser—or serve it locally:

```bash
npx serve .
```

## Research & Architecture

Built using verified findings gathered across **Exa** (GLSL shaders & curl-noise advection), **Firecrawl** (7-layer WebGL architecture, performance budgets & sandbox safety), and **Context7** (Three.js r128 ↔ modern API compatibility). See [`docs/RESEARCH_NOTES.md`](docs/RESEARCH_NOTES.md) for full details and source links.

## License

MIT
