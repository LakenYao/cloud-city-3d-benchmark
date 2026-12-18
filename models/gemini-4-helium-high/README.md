**Gemini 4 Helium High** · [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/helium/) · [版本对照表](../../README.md) · [评测提示词](../../PROMPT.md)

# THE CITY ABOVE THE CLOUDS — Aurelia

An interactive, real-time procedural 3D floating clockwork civilization built with **Three.js (WebGL 2)**, custom **GLSL shaders**, procedural PBR textures, **Web Audio API** spatial ambience, and mathematically synchronized mechanical kinematics.

All primary 3D geometry, textures, environment lighting, shaders, and audio are generated programmatically at runtime — zero downloaded 3D models, zero external asset packs, and zero runtime CDN calls (Three.js `0.170.0` is vendored locally in `vendor/three/`).

---

## Quick Start (Windows)

### Option 1 — One-Click Launch (Recommended)
Double-click **`launch.bat`**.  
It automatically starts Python's built-in HTTP server at **`http://127.0.0.1:8085`** and opens your default browser.

### Option 2 — Manual Python Server
```powershell
cd gemini-4-helium-high
python -m http.server 8085 --bind 127.0.0.1
```
Then open `http://127.0.0.1:8085`.

### Option 3 — Optional Vite Dev Server (requires Node.js)
```powershell
npm install
npm run dev
```

### URL Deep-Link Parameters (Optional)
You can jump straight to a specific mood/viewpoint:
- `?view=hero|aerial|clock|street|engine|underside|observatory`
- `?time=21.6` (0–24 hours)
- `?weather=clear|overcast|rain|snow`
- `?explode=1` (0–1 exploded engine view)
- `?stats=1` (open live telemetry panel)

---

## Architecture Overview

```
gemini-4-helium-high/
├── index.html                  # Viewport, local importmap, minimal smoked-glass HUD shell
├── styles.css                  # Victorian-observatory glassmorphism styling & responsive layout
├── launch.bat                  # One-click Windows launcher (port 8085)
├── package.json / vite.config.js
├── vendor/three/               # Locally vendored Three.js 0.170.0 + addons
└── src/
    ├── main.js                 # Bootstrap, PMREM IBL, EffectComposer bloom, raycasting, telemetry loop
    ├── core/
    │   ├── rng.js              # Deterministic Mulberry32 PRNG + 2D fBM noise
    │   ├── state.js            # Simulation state, quality presets, 24h phase labels
    │   └── selectables.js      # Interactive landmark & engine-assembly registry
    ├── materials/
    │   ├── textures.js         # Procedural Canvas2D maps (brushed brass/copper/bronze, ashlar, tiles, wood, Roman clock dial, stitched belt, fabric stripes, stucco, cobble)
    │   └── library.js          # Distinct PBR materials + wetness & night-emissive controls
    ├── geometry/
    │   ├── primitives.js       # Exact spur gear, internal ring gear, grooved pulley, tangent belt loop, helical spring, curved prop blade, rivet ring, stone arch, pipe spline, onion dome
    │   └── terrainHeight.js    # Single-source-of-truth heightfield, terraces, pond basin & river carving
    ├── world/
    │   ├── island.js           # Top terrain, outward-wound stratified cliff underside, stalactites, plaza compass rose, winding paths & secret Cliff Workshop
    │   ├── water.js            # Custom GLSL animated pond/river water, parabolic waterfall curtains, splash foam & rotating water wheel
    │   ├── clockTower.js       # Grand Chronos Clock Tower (functional hands, exposed meshing gears, swinging bell, onion dome, armillary vane, resonance spires)
    │   ├── buildings.js        # Varied townhouses/shops, market stalls & fountain, Glass Conservatory, 2 wind-driven windmills, street lamps & benches
    │   ├── nature.js           # Layered swaying trees (pine & broadleaf), boulders, instanced grass tufts & wildflowers
    │   ├── satelliteIsland.js  # Companion Celestial Orrery Islet with Keplerian armillary rings & catenary sky-gondola
    │   └── transport.js        # 3 sculpted airships on 3D spline loops, elevated railway viaduct + train, arched stone bridge, docking pier & rack-and-pinion cliff elevator
    ├── mechanical/
    │   └── engine.js           # Underside Aetherial Perpetual Engine (4 drift-free exploded layers)
    ├── environment/
    │   ├── sky.js              # GLSL 24h atmospheric scattering dome + sun/moon + pinpoint twinkling stars
    │   ├── clouds.js           # Dual-layer volumetric-looking GLSL cloud ocean, drifting horizon puffs & distant sculpted rock spires
    │   ├── lighting.js         # Dynamic directional sun/moon shadows, sky/cloud bounce, underside cyan engine glow & night plaza pool
    │   ├── weather.js          # Smoothly blended Clear / Overcast / Rain / Snow particles & PBR wetness
    │   └── livingWorld.js      # Chimney smoke, waterfall mist, dust motes, flocking birds, strolling villagers & waving flags
    ├── camera/
    │   └── cameraController.js # OrbitControls, 7 presets, object focus/return stack & 6-sequence Cinematic Tour
    ├── audio/
    │   └── soundscape.js       # Procedural Web Audio API spatial ambience (wind, engine hum, water, rain, bronze clock chime)
    └── ui/
        └── hud.js              # Minimal HUD controls, contextual selection panel, live telemetry & keyboard shortcuts
```

---

## Mechanical Engineering Highlights (`src/mechanical/engine.js`)

- **Spur Gear Train (Module `m = 0.42`)**: Pitch radius `Rp = (m · z) / 2`. Master drive gear `G0 (24T)` meshes externally with `G1 (16T)` → `G2 (12T)`, `G3 (20T)`, `G4 (14T)`, and `G5 (18T)` at exact center distances `Rp_A + Rp_B`, opposite directions, and exact tooth-count velocity ratios `ω_B = -ω_A · (z_A / z_B)`.
- **Belt Drive**: Coaxial grooved brass pulleys (`r = 1.95 m`) connected by a closed tangent leather belt loop whose stitched UV scrolls at exact belt surface velocity synchronized to `G5`.
- **Crank-Slider Pistons (4 Radial Banks)**: Exact closed-form kinematics (`r = 1.22 m`, `L = 3.65 m`, `L/r = 2.99`):  
  `pX = r cos(θ)`, `pZ = r sin(θ)`, `s = pX + sqrt(L² - pZ²)`, connecting rod aligned analytically from `(pX, pZ)` to `(s, 0)`.
- **Counter-Rotating Venturi Turbine & Outriggers**: Dual 8-blade helical fans rotating in opposite directions inside an aged-bronze Venturi shroud, flanked by 4 coil-spring suspended lift rotors.
- **Drift-Free Exploded View**: Every mechanical layer computes `y = baseY + explodeAmount * deltaY`, guaranteeing zero cumulative drift across repeated explode/assemble cycles.

---

## Six Original Creative Features

1. **Celestial Orrery Satellite Islet** — A companion floating rocky islet carrying a domed observatory, nested rotating Keplerian armillary rings, and a swaying brass-and-glass gondola on a catenary cable.
2. **Aether Resonance Chime Spires** — Four tuning-fork brass spires around the central plaza with levitating crystals that pulse when the clock bell rings or engine accelerates.
3. **Sunken Glass Conservatory** — Vaulted brass-and-glass greenhouse sheltering glowing bioluminescent sky-ferns that brighten after Blue Hour.
4. **Engineer's Cliff Workshop** — Recessed stone-arch alcove beneath the south-east cliff rim with glowing hearth, lathe bench, hanging lantern, and wrought-iron railing.
5. **Weather-Responsive Barometric Awnings** — Market stall and shop awnings automatically tilt steeper during rain, overcast, and snow, reacting dynamically to wind flutter.
6. **Overshot Archimedes Water Wheel** — Wooden-and-brass wheel mounted on the south river chute driving along the cascading aqueduct right before the waterfall drop.

---

## Controls & Keyboard Shortcuts

- **Mouse**: Left-drag to orbit · Scroll to zoom · Right-drag to pan · Click landmarks/airships/train/engine assemblies to inspect & focus.
- **`C`**: Toggle Observatory Controls drawer
- **`T`**: Start / Stop 6-sequence Cinematic Tour (any mouse drag/scroll interrupts cleanly)
- **`E`**: Toggle animated Exploded Mechanical View
- **`M`**: Mute / Unmute spatial Web Audio soundscape
- **`S`**: Toggle live telemetry stats panel
- **`P`**: Capture PNG screenshot
- **`F`**: Toggle Fullscreen
- **`H`**: Presentation Mode (hide all UI)
- **`R`**: Reset camera and simulation state
- **`Esc`**: Stop tour / close selection card

---

## Actual Verification & Measured Telemetry

Verified by serving `http://127.0.0.1:8085` locally and inspecting live **Google Chrome** WebGL 2 renders at `1280×720` with zero JS, Three.js, shader, or `NaN` bounding-sphere errors (note: `renderer.info.autoReset = false` accumulates the full frame pass including `EffectComposer` bloom):

| Metric | Measured Value (Headless Chrome SwiftShader CPU, `Balanced` Preset) |
| --- | ---: |
| Draw Calls | `1,991` |
| Triangles | `251,040` |
| Active Scene Objects | `1,968` |
| Geometries | `1,002` |
| Textures | `50` |
| Engine RPM (at `1.0×` speed) | `11.0` |
| Frame Rate (CPU software SwiftShader only) | `~2 FPS` (`~485 ms`) |

*Honest note on FPS:* Hardware-GPU frame rates were not benchmarked inside this headless CPU-rendered environment; the `~2 FPS` figure above reflects SwiftShader CPU software rasterization. Real desktop GPU hardware runs significantly faster, and the `Performance` preset disables bloom and reduces shadow map resolution (`1024`) and pixel ratio (`1.0`).

### Known Limitations & Future Polish Opportunities
- Draw call count (`1,991`) could be substantially reduced via static geometry batching (`BufferGeometryUtils.mergeGeometries`) for low-power integrated/mobile GPUs.
- Screen-space Depth of Field (BokehPass) and planar real-time water mirror reflections are intentionally omitted in favor of crisp Fresnel sky reflections and subtle selective bloom to preserve clarity and interactive stability.
- Audio playback requires user interaction (`M` or clicking the mute icon) per browser autoplay policy and was not acoustically auditioned in headless verification.
- The `Street` and `Orrery Islet` camera presets and live mouse drag/click raycasting were wired and verified structurally in code, with visual screenshot inspection completed for `Hero Golden Hour`, `Aerial`, `Clock Tower`, `Underside Exploded Engine`, `Moonlit Night`, and `Rain`.
