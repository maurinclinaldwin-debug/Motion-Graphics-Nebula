# Research Notes — Motion Graphics Nebula

This repository incorporates verified technical insights gathered across **Exa**, **Firecrawl**, and **Context7**.

## 1. Shader & Volumetric Techniques (Exa)

- **Rotated fBM (~27.5° / `0.5 rad`)** — Prevents axis-aligned grid artifacts across octaves ([How to Implement Fractional Brownian Motion in GLSL](https://salivity.github.io/glsl/article/how-to-implement-fractional-brownian-motion-in-glsl), [The Book of Shaders: FBM](https://thebookofshaders.com/13/)).
- **Two-Level Domain Warping** — `pattern(p) = fbm(p + w * r)` where `q = fbm(p)` and `r = fbm(p + w * q)`, exposing intermediate vectors `q` and `r` for multi-channel color grading ([shaders.art — Domain warping](https://shaders-art.com/learn/domain-warping)).
- **Inscribed-Circle Soft Sprites** — Falloff reaches `0.0` before quad corners (`pow(max(1.0 - 2.0 * d, 0.0), 3.0)`) to avoid square additive stacking artifacts ([Med D. Bouthouri — GPU Particles](https://www.bouthouri.co/en/blog/particles-with-shaders)).
- **NaN-Safe Bloom Hygiene** — Wrapping `pow()` bases in `max(x, 0.0)` and denominators in `max(dist, 0.001)` prevents black NaN blowout ([Partii — Shaders and the look](https://www.partii.games/docs/build/shaders-and-look)).
- **Non-Drifting Pointer Parallax** — Computes `camera.position = baseOrbitPos + dampedOffset` each frame instead of accumulating offset into a lerped camera ([The Cosmic Within — Devpost](https://devpost.com/software/the-cosmic-within)).

## 2. WebGL Architecture & Performance Budgets (Firecrawl)

- **Additive Layering (Low Draw Calls)** — Sky dome + spectral starfield + cloud core + glow sprite + astrolabe rings + single `InstancedMesh` (180 kinetic shards = 1 draw call) ([ck42bb/procedural-stars-threejs](https://github.com/ck42bb/procedural-stars-threejs), [Mint WebGPU & Three.js Guide](https://docs.mint.gg/guides/webgpu-and-threejs-instancedmesh-batchedmesh-and-lod-performance-guide)).
- **DPR Clamping** — Always cap pixel ratio with `Math.min(window.devicePixelRatio, 2)` to avoid 9×–16× fill-rate spikes on flagship phones ([Hon Tran: Three.js Performance](https://www.hontran.dev/blog/three-js-performance-optimization)).
- **Additive Blending Rule** — Combine `THREE.AdditiveBlending` with `depthWrite: false` and `transparent: true` ([Three.js Discourse: AdditiveBlending](https://discourse.threejs.org/t/does-three-js-support-additive-blending-for-opaque/36190)).
- **Sandboxed Iframe & Motion Accessibility** — Zero external texture fetches (procedural offscreen canvas halo), `webglcontextlost`/`webglcontextrestored` handling, and `prefers-reduced-motion` detection ([web.dev: Sandboxed iframes](https://web.dev/articles/sandboxed-iframes), [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)).

## 3. Three.js API Compatibility (Context7)

- **Color Space Guard (r128 ↔ r155+)** — Uses feature-detection so `outputColorSpace = THREE.SRGBColorSpace` is applied on modern Three.js while `outputEncoding = THREE.sRGBEncoding` is applied on r128 ([WebGLRenderer.js](https://github.com/mrdoob/three.js/blob/dev/src/renderers/WebGLRenderer.js), [Migration-Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide)).
- **CSS-Independent Resize** — Calls `renderer.setSize(w, h, false)` and updates `camera.aspect` + `updateProjectionMatrix()` on resize ([WebGLRenderer.js](https://github.com/mrdoob/three.js/blob/dev/src/renderers/WebGLRenderer.js)).
- **Delta Clamping & Cleanup** — Clamps `dt` to `0.05s` to prevent tab-switch jumps and explicitly disposes geometries, materials, textures, and renderer on teardown ([cleanup.html](https://github.com/mrdoob/three.js/blob/dev/manual/pages/cleanup.html)).
