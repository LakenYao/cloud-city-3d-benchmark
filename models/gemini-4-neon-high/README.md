**Gemini 4 Neon High** · [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/neon/) · [版本对照表](../../README.md) · [评测提示词](../../PROMPT.md)

# The City Above the Clouds — Aethelgard Chrono-Aether Citadel

A 100% procedurally generated, real-time interactive 3D WebGL 2 experience built with **Three.js**, **GLSL shaders**, **Web Audio API**, and **Vite**. Every architectural structure, geological formation, tree, vehicle, mechanical gear, piston, pulley belt, texture, and ambient sound is generated programmatically from deterministic seeded code—with zero downloaded 3D models, external asset libraries, or paid APIs.

---

## Quick Start (Windows One-Click)

Double-click **`launch.bat`** in the project root.
- If **Node.js** is installed (on `PATH` or `%LOCALAPPDATA%\Programs\nodejs`), `launch.bat` automatically installs dependencies if needed, starts the Vite dev server on `http://127.0.0.1:5173`, and opens your browser.
- If Node.js is not present but **Python 3** is available, `launch.bat` automatically serves the prebuilt production bundle (`../../docs/neon/`) on `http://127.0.0.1:5173`.

### Manual Setup & Commands

```bash
npm install
npm run dev      # Start Vite dev server on http://127.0.0.1:5173
npm run build    # Build optimized production bundle to dist/
npm run preview  # Preview production build on http://127.0.0.1:4173
```

---

## Controls & Keyboard Shortcuts

| Input | Action |
| --- | --- |
| **Left Drag / Right Drag / Scroll** | Orbit, pan, and zoom freely (including full 360° underside inspection) |
| **Left Click on Landmarks / Engine** | Select object, focus camera smoothly, and inspect live contextual telemetry |
| `1` – `5` | Camera Modes: `1` Orbit · `2` Aerial Overview · `3` Street · `4` Underside Engine · `5` Follow Airship |
| `R` | Reset Camera |
| `T` | Toggle 6-Sequence Automatic Cinematic Tour (any mouse/scroll input immediately regains manual control) |
| `E` | Toggle Animated Exploded Mechanical View (zero-drift reversible assembly separation) |
| `C` | Toggle Collapsible Controls Drawer |
| `M` | Mute / Unmute Spatial Procedural Web Audio |
| `F` | Toggle Live Measured Performance Telemetry Panel |
| `H` | Presentation Mode (Hide / Show entire UI) |
| `P` | Capture PNG Screenshot |
| `Esc` / `Backspace` | Close selection card (`Backspace` returns to previous viewpoint) |

---

## Architecture Overview

```text
gemini-4-neon-high/
├── index.html                  # HUD shell, loading curtain & responsive layout
├── launch.bat                  # One-click Windows launcher (Node/Vite + Python dist fallback)
├── package.json / vite.config.js
└── src/
    ├── main.js                 # Deterministic bootstrap & frame-rate independent simulation loop
    ├── styles/main.css         # Victorian-horological glassmorphic HUD styling
    ├── utils/
    │   ├── rng.js              # Seeded Mulberry32 PRNG, 2D FBM/Ridged noise & damping math
    │   └── geometry.js         # Involute spur gears, tangent pulley belts, springs, domes, batching
    ├── materials/
    │   ├── textures.js         # 14 procedural canvas textures (wood, stone, tiles, clock dial, belt, etc.)
    │   └── library.js          # 12+ PBR material families with dynamic night glow, wetness & snow frost
    ├── world/
    │   ├── terrain.js          # Stratified floating crag, arched underside engine vault & satellite island
    │   ├── water.js            # GLSL flowing river & mirror pond shader, ballistic waterfall & mist
    │   ├── clockTower.js       # 34m Grand Horologium (4 faces, swinging pendulum, meshing escapement, bell)
    │   ├── city.js             # 18 individually varied half-timbered buildings, windmill foundry, lamps & citizens
    │   ├── landmarks.js        # 5 original creative features (Observatory/Orrery, Helio-Lotus, Wind-Harp, etc.)
    │   ├── nature.js           # Procedural oaks/pines/cypresses, swaying grass, wildflowers & hanging roots
    │   ├── engine.js           # 6-layer explodable underside engine (gears, crank-slider pistons, belts, turbines)
    │   └── transport.js        # 3 dirigibles (with docking state machine), viaduct steam tram & cliff sky-lift
    ├── environment/
    │   ├── sky.js              # 24h 10-stage GLSL Rayleigh/Mie atmospheric sky dome, stars & light shafts
    │   ├── clouds.js           # Instanced multi-layer cloud ocean & drifting sky wisps
    │   └── weather.js          # Smooth 4-state weather (Clear/Overcast/Rain/Snow), birds & night sky-moths
    ├── systems/
    │   ├── renderer.js         # WebGL 2 ACES renderer, PMREM reflections, selective bloom & 3 quality presets
    │   ├── camera.js           # Damped OrbitControls, presets, 6-sequence tour & focus-return stack
    │   ├── interaction.js      # Click raycasting, pulsing brass selection halo & live landmark telemetry
    │   └── audio.js            # Procedural Web Audio API spatial soundscape & FM bronze bell chimes
    └── ui/
        └── controller.js       # Complete HUD wiring, keyboard shortcuts & live measured stats
```
