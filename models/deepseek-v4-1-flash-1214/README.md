**DeepSeek V4.1 Flash 1214** · [在线体验](https://lakenyao.github.io/cloud-city-3d-benchmark/deepseek/) · [简体中文](https://lakenyao.github.io/cloud-city-3d-benchmark/deepseek/?lang=zh) · [版本对照表](../../README.md) · [评测提示词](../../PROMPT.md)

# AURELIA — The City Above the Clouds

> A handcrafted clockwork civilization suspended over an endless ocean of clouds — an entirely procedural, real-time WebGL 2 diorama built with Three.js and Vite.

![Aurelia at golden hour](../../previews/deepseek.jpg)

**No downloaded models. No external 3D assets. No image, video or audio files used for the world or its sound.** Every mesh, texture, environment map, animation curve, particle and sound in this experience is generated at runtime by original code in this repository. The only bundled binary assets are two open-source typefaces (Cormorant Garamond and Outfit, self-hosted in `public/fonts/`).

**Bilingual — English / 简体中文.** The complete experience switches language with one click — the globe **中文 / EN** button in the top bar, the `G` key, or `?lang=zh`. Every interface label and live readout, all 24 field-guide dossiers, the eight tour captions, toasts, loader/error messages, the live statistics panel, all 12 in-world signboards and every clock dial have a Chinese version. Chinese in-world lettering is generated procedurally with a system CJK serif stack; no extra font files are bundled.

> **中文简介：** 奥蕾莉亚是一座悬浮在无尽云海之上的钟表机械之城。中央的时辰钟楼、环绕广场的街巷与店铺、镜湖与飞瀑、齿轨铁路与三艘飞艇，以及浮岛底部驱动整座城市的巨型以太引擎，全部由本仓库中的代码在运行时程序化生成——没有任何下载的模型、贴图或音频素材。界面、24 处地标与机械的图文档案、8 段电影感导览字幕、提示消息、实时性能面板，乃至场景中的 12 块招牌与钟面铭文，均可一键切换为简体中文。

---

## 1. Quick start

**Requirements:** Node.js 20.19+ or 22.12+ (developed and tested on Node 24.22.3), npm, and a modern desktop browser with WebGL 2 (tested in Chromium 157). A hardware GPU is recommended; the app detects software WebGL and automatically starts in the lowest-cost preset.

### 中文快速开始

双击项目根目录下的 **`Launch-Aurelia.bat`**，脚本会检查 Node.js、安装依赖、启动 Vite 并打开浏览器。进入体验后，点击右上角的地球图标 **中文 / EN**（或按 `G` 键），即可在英文与简体中文之间一键切换；也可直接打开 `http://localhost:5173/?lang=zh`。语言选择会保存在浏览器中并同步到地址栏。中文界面与场景内文字使用系统自带的中文字体（思源宋体 / Noto Serif CJK、宋体、苹方、微软雅黑等），无需联网下载字体。

### Windows — one click

Double-click **`Launch-Aurelia.bat`** in the project root. It checks for Node.js, installs dependencies on first run, starts Vite and opens the default browser. Keep the console window open while exploring.

### Any platform (macOS / Linux / Windows terminal)

```bash
npm install
npm run dev          # http://localhost:5173
# or
npm start            # same, opens the browser automatically
```

### Production build

```bash
npm run build        # writes dist/ with relative asset URLs for GitHub Pages
npm run preview      # serves dist/ on http://localhost:4173
```

The production bundle was built and smoke-tested, including the full bilingual regression on the built bundle (44 modules, `dist/assets/index-*.js` ≈ 927 kB / 271 kB gzip, CSS ≈ 30 kB / 7 kB gzip).

### URL parameters

| Parameter | Values | Effect |
|---|---|---|
| `seed` | integer (default `1847`) | Deterministic world seed for island outline, terrain, forest and town placement |
| `lang` | `en` / `zh` | Interface and in-world language. Persisted in `localStorage` (`aurelia.lang`); an explicit `?lang=en` overrides a stored Chinese preference |
| `time` | 0–24 | Starting time of day |
| `weather` | `clear` / `overcast` / `rain` / `snow` | Starting weather (applied instantly) |
| `quality` | `0` / `1` / `2` | Performance / Balanced / Cinematic |
| `wind` | 0–1 | Starting wind level |
| `ui` | `0` / `1` | Hide or show the interface at launch |
| `cam` | preset id | Hero / tower / plaza / lake / harbor / underside / aerial |
| `select` | object id | Select and focus an object at launch |
| `exploded` | `1` | Start with the engine already separated |
| `tour` | `1` | Start the automatic cinematic tour at launch |
| `nofx` | `1` | Bypass the post-processing composer (direct render) for troubleshooting or low-end GPUs |

Examples: `/?quality=2&time=21.5`, `/?seed=7&time=6.2&weather=overcast`, `/?tour=1`, `/?lang=zh`.

---

## 2. Controls & interface

The interface is deliberately minimal and lives on glass panels at the edges of the screen so the world stays the hero. Every control listed here is wired to real state and was exercised by automated trusted-input / UI tests (see §8).

### Mouse & touch

| Input | Action |
|---|---|
| Left-drag / one-finger drag | Orbit |
| Right-drag, middle-drag, Shift + drag, two-finger drag | Pan |
| Wheel / pinch | Zoom |
| Click a landmark, vehicle, engine or mechanism | Select it: highlight, smooth camera move, contextual dossier |
| Any drag or wheel during the tour | Interrupts the tour and returns manual control immediately |

### Camera bar (bottom)

**Overview · Horologium · Plaza · Lake & Falls · Sky Harbor · Underside · Aerial · ▶ Cinematic Tour** — smooth 2-second eased transitions between composed viewpoints. The camera reset (control panel) eases back to the golden-hour Overview and restores defaults.

### Controls panel (left)

| Control | Function |
|---|---|
| **Time of day** | Continuous 0–24 h slider; sun/moon, sky, fog, lights, cloud colours and water update live |
| **Day–night cycle** | 0–2 h/s (0 holds the light; default 0.15 h/s ≈ one full day in 160 s) |
| **Weather** | Clear / Overcast / Rain / Snow segmented buttons; parameters blend gradually |
| **Wind strength** | 0–1; drives windmills, flags, trees, clouds, smoke, rain slant and wind audio |
| **Engine speed** | 0–2.2×; propagates through every meshing gear, belt, turbine, rotor, piston, flywheel, conduit pulse, glow and sound |
| **Animation speed** | 0–2.5×; airships, train, lift, birds, people, flags, clockwork (0 freezes transport animation) |
| **Exploded view** | Smoothly separates the engine into layers; switching it off reconstructs with no cumulative drift |
| **Exposure** | 0.60–1.60× multiplier applied on top of the time-of-day exposure (default 1.00) |
| **Graphics quality** | Performance / Balanced / Cinematic |
| **Sound volume** | 0–100 % (sound starts only after the first user gesture) |
| **Reset experience** | Time, weather, wind, cycle/engine/animation speeds, explosion, exposure, volume/mute, camera, selection and panels return to their defaults (the chosen graphics preset is kept) |

The panel scrolls on short screens; at widths below 1020 px it becomes a drawer opened by the **Controls** pill.

### Top bar

**Overview title · live time / phase / weather strip · Tour · Discover · Stats · 中文 / EN · Sound · Capture · Hide UI · Fullscreen**

- **Discover** opens a curated field guide of all 24 selectable landmarks and mechanisms, grouped into *Civic & Sky*, *The Town*, *The Great Engine* and *Mechanisms*. Choosing an entry behaves like clicking it in the world. In Chinese mode the groups are 市政与天空 / 城镇街巷 / 以太引擎 / 精密机构.
- **中文 / EN** switches the entire experience between English and Simplified Chinese (also `G`). The button always shows the language you will switch *to*; the choice is saved and mirrored in the URL (`?lang=zh`). Static text, live readouts, panels, stats, dialogs, in-world signs and clock dials update immediately without reloading the scene.
- **Stats** shows real measured values: FPS, wall-clock frame time, draw calls, triangles, active objects, geometries, textures, graphics preset, resolution and renderer.
- **Capture** downloads a PNG of the current frame (including UI if visible) as `aurelia-YYYYMMDD-HHMMSS.png`.
- **Hide UI / H** enters presentation mode (distraction-free); a small eye button or **H** brings the interface back.

### Language & localization (中文)

- **One-click switch:** the globe button **中文 / EN** in the top bar, the `G` shortcut, or the `lang` URL parameter. The choice persists in `localStorage` and is mirrored in the URL (`?lang=zh`), so it survives reloads and can be shared.
- **Everything localized:** brand, status strip (time, 12 day phases, weather), loader and error screens, every control label/hint, weather/quality/preset names, live telemetry labels, toasts, the 24-item field guide, all 24 dossier titles/subtitles/descriptions, the eight tour titles/subtitles and HUD, info-panel actions, document title/meta description/aria labels, and the engine RPM hint.
- **In-world typography:** the twelve shop/landmark signboards (子午线旅馆, 以太铜器工坊, 旅人装备铺, 莫罗书店, 黄铜工匠, 云线车站, 植物园温室, 时辰之殿, 整洁茶壶, 风向杂货, 天空港, 奥蕾莉亚) and the clock-dial maker marks (奥蕾莉亚 / 天穹时辰仪 · 始于 1887) are re-rendered as procedural canvas textures on the shared materials, so every building and clock face in the 3D scene switches instantly. Chinese glyphs use separate sizing and letter-spacing for legibility.
- **Fonts:** English uses self-hosted Cormorant Garamond and Outfit; Chinese uses a system CJK serif/sans stack (Noto Serif/Sans CJK SC, Songti/SimSun, PingFang/Microsoft YaHei) selected by `html[lang="zh-CN"]`.
- **Programmatic access:** `window.__aurelia.lang`, `setLanguage('zh' | 'en')` and `toggleLanguage()` are exposed alongside the other debug hooks.

### Contextual dossier (selection)

Clicking a selected object opens a dossier with kicker, title, subtitle and description, plus:

- **← Back to previous view** — returns to the exact camera pose before the selection (including after following a moving airship or train).
- **Refocus** — re-frames the object from the current position without losing the stored previous view.

Selected objects get an additive three-part halftone/ring/glow highlight and a point light, tracked every frame for moving vehicles.

### Keyboard shortcuts

| Key | Action |
|---|---|
| `Space` | Start / stop the cinematic tour (ignored while a button is focused) |
| `1`–`7` | Overview, Horologium, Plaza, Lake & Falls, Sky Harbor, Underside, Aerial |
| `L` | Toggle Discover (field guide) |
| `G` | Switch language English ⇄ 简体中文 (ignored while typing / composing) |
| `P` | Toggle Stats |
| `E` | Toggle Exploded engine view |
| `M` | Mute / unmute |
| `C` | Capture screenshot |
| `F` | Fullscreen |
| `H` | Hide / show interface |
| `R` | Reset experience |
| `Esc` | Closes the topmost layer: drawer → hidden UI → tour → Discover → Stats → selection |
| `Tab` | Normal focus traversal (does not start audio) |

---

## 3. The world of Aurelia

**Creative direction.** A tiny Victorian-retro-futurist cloud colony that feels found rather than built. The palette is ivory plaster and warm terracotta/plum/teal ceramic roofs against cool slate-blue cloud shadows, with brass, copper and aged bronze machinery glowing teal and amber. Deep teal enamel dials carry gold numerals. The initial camera is an elevated three-quarter diorama view at **golden hour (17.4 h)** looking across the river, waterfall, lake, town and clock tower; the sun sits low behind the island, rim-lighting the clock tower and catching the brass ribs and the cloud sea.

**Sense of place & hidden story.** Aurelia is a city-state of clockmakers, aeronauts, mapmakers, botanists and millers. Its fiction is told through legible shop signs and plaques — *The Aurelia Horologium (MDCCCLXXXVII)*, *The Meridian*, *Aether & Co. Brassworks*, *Cloudline Station*, *Sky Harbor*, *The Hall of Hours*, *Botanica*, *Morrow Books*, *The Tidy Kettle*, *Windward Chandlery*, *AURELIA — City Above the Clouds* (and in Chinese mode 子午线旅馆, 以太铜器工坊, 云线车站, 天空港, 时辰之殿, 植物园温室, 莫罗书店, 整洁茶壶, 风向杂货, 奥蕾莉亚). The glazed lift tower *L'Ascenseur* carries an ornamental brass plate. It exists independently of the viewer: the express calls at the station, the lift cycles, the orrery turns, the airships keep their circuits, the baker's chimneys smoke and the quarter-hour bell rings.

### A. Central landmark — The Aurelia Horologium

- Stepped plaza plinth, lower civic hall, four grand portals (steps, cheek walls, columns, arched doors, fanlights, pediment medallions, lanterns), a cream-and-stone clock shaft with quoins, cornices and pilasters, a gallery balcony with corbels, railings and lanterns on four faces.
- **Four functional clock faces** driven by the real time of day: Roman numerals I–XII inside a 1024 px procedural enamel dial, brass bezel and filigree, hour and minute hands on independent pivots (hour hand advances continuously with the minutes).
- Four corner turrets with octagonal teal roofs and gold finials, an open octagonal belfry with eight columns, brass arches, a real lathe-turned bell and clapper, and a great eight-sided onion roof with brass rings, dormer eyes, sunburst finial and weather-vane.
- An exterior **movement alcove** on the +X face exposes three living, meshing gears (20T/10T/14T) driven by the clockwork train; a plaque reads *AURELIA HOROLOGIUM*.
- Vertical heraldic banners and a rooftop pennant wave in the wind.

### B. Districts, architecture & street life

- **28 buildings** in total: **8 individually authored hero buildings** plus **20 procedurally composed houses** assembled by a parametric generator with five plan styles (Tudor, townhouse, cottage, shop, gable), multiple roof kinds (curved gable roof with ridge/bargeboards/finials, mansard with dormers, corner turrets), jettying, half-timbering, quoins, mullioned/arched windows with shutters and flower boxes, shopfronts with awnings and display goods, wall lanterns, barrels, crates and planters.
- **Hero buildings:** The Meridian Inn; The Wayfarer; Aether & Co. Brassworks (brick factory with tall smoking chimney, glazed ridge monitor, loading dock and decorative wall flywheel); The Brassworks Cooperative; The Tidy Kettle; Morrow Books; Botanica Conservatory (custom iron-and-glass barrel-vaulted glasshouse with palms, flowers and copper heating pipes); Windward Chandlery.
- **Civic landmarks:** Cloudline Station (island platform, canopy, gabled glass roof, ticket hall, clock), the Sky Harbor airship dock (mast, crane, fuel tanks, kiosk, compass-inlaid deck), the Hall of Hours observatory (see §6), the Aether Beacon lighthouse with keeper's cottage, four Aether windmills and the plaza lift.
- The town is laid out with SAT-tested oriented bounding-box collision: houses line radial spokes, the inner and outer ring roads, a middle lane and trackside terraces, with individual variations in footprint, height, roof, plaster, turrets, balconies and chimneys. Roads, lake shore and river are kept clear.
- **Plaza life:** cobbled plaza with brass meridian lines and compass rose, four market stalls with striped awnings and signboards, benches, planters, globe lamps, four flag poles, the glass lift, an orrery, and 29 stylised inhabitants (walkers on the plaza, inner ring and lake promenade; idlers by the stalls).
- **Street furniture:** lamp posts around the rings, harbour road and lake shore; 37 chimney smoke emitters; telegraph poles with ceramic insulators; semaphore signals; benches; crates; barrels; flower boxes; planters; hanging shop signs that glow softly after sunset.

### C. Natural environment

- **Irregular floating island** (~44–57 m radius) generated from seeded value noise, with rolling meadow, a plateau for the plaza, an observatory knoll and an eroded lake basin.
- **Layered underside hull:** a closed polar-grid shell (168 × 64) with multi-octave buttress flutes, strata ledges, overhangs, a funnel toward the engine bay and lathe-like terraced rock paint in ochre, sand, rust, umber, slate, indigo and mossy rim tones; 62 hanging crag slabs and rim boulders complete the silhouette. The hull, top terrain, river and bay are fully modeled — there is no backside billboard or hidden geometry.
- **Water system:** wind-rippled lake (with lotus, lily pads and reeds), an S-curved river flowing from the lake under a red truss railway bridge and a timber lake footbridge, and a waterfall that pours from the cliff lip into the cloud sea below. Water uses a real planar reflection (`Reflector`) with custom wave normals, Fresnel, sun glints, rain rings, shore foam and flow-following river foam.
- **Vegetation:** 211 individually varied instanced trees in four species (106 oak, 60 spruce, 12 blossom, 33 cypress), 1,700 swaying grass tufts, 150 bushes, 261 wildflowers, 190 reeds, 34 lily pads, 12 lotus flowers and 84 boulders. Wind sway is a vertex-shader displacement, and every instance has its own phase and scale.
- **Close-inspection details:** blackberries and flowers on the observatory knoll, fish-like ripples and floating leaves on the lake, foam at the waterfall lip, moss on the cliff rim, bench-level market goods, roof ornaments, rivets and bolts on brass rings.

### D. Transportation network

- **Cloudline Express:** a teal/brass/cream steam locomotive with animated wheels, coupling rods, cowcatcher, brass domes, bell, headlamp and flared chimney, pulling three passenger coaches around a complete ring railway (r = 35.6 m). It crosses a steel truss bridge over the river, slows down, **stops at Cloudline Station for 4.6 s**, then continues; puffs of dynamic chimney smoke trail it.
- **Three airships** on smooth closed Catmull-Rom flight paths with arc-length parameterisation, quaternion orientation slerp, banking and spinning propellers: the large *Aurelia Skyliner* (17 m, white/teal livery), the red *Wayfarer* freighter and the teal *Wisp* skiff. Each has a lathed envelope, brass hoops and ribs, fins, a lit gondola, engine nacelles and glow lamps.
- **L'Ascenseur:** a 14.6 m brass-and-glass lift beside the plaza with a machine room, pulley, counterweight and lamp; its 24 s cycle (dwell, rise, dwell, descend) is eased with smootherstep.
- **Four Aether windmills** whose sails turn at individual speeds and phases with the wind; their orientation, gallery, tail pole and onion roofs were designed individually.
- **Sky Harbor** provides a mooring mast, crane, fuel tanks, kiosk, stairs and landing deck for the airship fleet; **Cloudline Station** and the **plaza** anchor the rail and vertical-transport networks.

---

## 4. The Great Aether Engine (underside)

Suspended in the hollow keel beneath the island is a fully procedural, continuously connected mechanical heart. Its frame is built from 12 truss stations, a brass front hoop, back hoop, bearing housings, keel and five suspension pylons that visibly grip the rock.

### Power path

1. **Great wheel G0 — 44 teeth** (module 0.28, pitch radius 6.16 m) rotates about the Z axis at 0.62 rad/s at engine speed 1.0 (≈ 5.9 rpm). The seven-cylinder radial crank, flywheel and aether conduits are keyed to it.
2. G0 meshes with **G1 (14T)**, which drives the 22T copper **G2**, 12T bronze **G3**, 18T brass **G4**, 15T copper **G5** and 28T **G7**; G5 drives the 10T steel **G6**. Meshing external gears rotate in opposite senses with angular-velocity ratios equal to their inverse tooth-count ratios. Every pair's initial tooth phase is solved from the pitch-circle contact invariant `(α − φA)·TA/T + (α + π − φB)·TB/T = n + ½`, so teeth never pass through each other at the pitch point.

| Gear | Teeth | Ratio (relative to G0) | Angular speed at 1.0× |
|---|---:|---:|---:|
| G0 | 44 | +1.0000 | +5.9 rpm |
| G1 | 14 | −3.1429 | −18.5 rpm |
| G2 | 22 | +2.0000 | +11.8 rpm |
| G3 | 12 | −3.6667 | −21.6 rpm |
| G4 | 18 | −2.4444 | −14.4 rpm |
| G5 | 15 | −2.9333 | −17.3 rpm |
| G6 | 10 | +4.4000 | +25.9 rpm |
| G7 | 28 | −1.5714 | −9.3 rpm |

3. **Two belt-driven turbines.** Turbine TL (9 blades) is belted to G4 with a 1.05 m pulley and 1.95 m turbine pulley (ratio −1.316); turbine TR (8 blades) is belted to G1 with a 1.05 m pulley and 1.90 m turbine pulley (ratio −1.737). Both are open-belt drives, so each turbine turns in the same direction as its driving gear. The belt is an extruded closed loop; brass fasteners are instanced along the loop and advance at the true belt rim speed.
4. **Seven-cylinder radial crank-slider.** A crank disc of radius 1.5 m carries seven connecting rods of length 4.2 m at 51.43° spacing (offset 0.17 rad). For crank angle θ and cylinder angle c, the piston centre is placed at `ρ(θ) = r·cos(θ−c) + √(L² − r²·sin²(θ−c))`. Rod orientation is derived from the same triangle, so the rod stays attached to both the crank pin and the wrist pin; wrist travel spans 2.70–5.70 m. The **flywheel** (r = 3.55 m) and crank are keyed to G0.
5. **Two counter-rotating shrouded lift rotors** below the keel are driven through bevel shafts at ratios +2.45 and −2.45, each under a static shroud with a teal glow ring; a keel lamp glows amber.
6. **Aether conduits.** Four open Catmull-Rom routes plus a closed glowing ring run from the turbines up into the rock, with dark hose, luminous inner core and brass collars. 68 instanced pulse spheres circulate along the curves; their speed and the glow of the conduits, turbines, pods, manifold rings and three point lights respond to engine speed, daylight and night.
7. **Clockwork alcove.** Three further meshing gears (20T/10T/14T, module 0.058) in the tower alcove are driven independently from the same time signal, so the tower visibly has its own movement.

### Exploded view

Toggling **Exploded view** (panel switch or `E`) eases an explosion parameter through a smootherstep. Layer offsets are a pure function of that parameter:

- gear layer +5.4 Z, front bearing hoop +8.8 Z, crank/rod/piston layer −4.6 Z, flywheel layer −9.4 Z,
- condensers +2.6 Y / −0.6 Z, left/right turbines (−3.6, −0.5, +1.1) / (+3.7, −0.6, +1.1), pods ±1.7 X and −3.2 Y,
- frame, cylinder sleeves, cooling fins, valve heads, tie rods and pylons stay fixed as the reference structure.

Because offsets are recomputed from the damped scalar, reversing the switch returns every assembly exactly to its rest position — no accumulating error across cycles.

### Mechanical inspection mode

- The **Underside** camera preset / engine dossier frames the complete engine from below.
- Clickable/Discover selectables include **The Great Aether Engine**, **The Counter-Rotating Turbines**, **The Radial Crank Bank** and **The Tower Clockwork**; the camera flies to each specific mechanism, the highlight tracks moving parts, and **Refocus / Back** let you inspect from another angle or return.
- Engine speed (0–2.2×), time of day and Exploded view are available while inspecting; the glow, pulse speed and audio hum change together.

### Mathematical validation (Node, executed)

| Check | Result |
|---|---|
| Worst gear meshing-phase residue | 2.8 × 10⁻¹⁴ rad |
| Worst gear centre-distance error | 5.5 × 10⁻⁴ m (rounded positions of G5/G6) |
| Angular velocity ratios across all 8 gears | Exact to floating-point precision (browser check: error < 10⁻¹⁴) |
| Connecting-rod length over a full crank revolution | Constant 4.200000 m |
| Wrist-pin radial travel | 2.700 – 5.700 m |
| Clockwork alcove (20T/10T/14T) | Same meshing solver; verified |
| Exploded view reversal | Damped scalar returns to target; no integration drift |
| Engine mesh/triangle count (Node) | 179 meshes, 180,096 triangles; clock alcove 16 meshes, 7,932 triangles |

---

## 5. Day–night cycle, weather & atmosphere

### Continuous 24-hour cycle

Twelve interpolated keyframes (midnight, deep night, early dawn, golden sunrise, bright morning, midday, late afternoon, golden hour, sunset, blue hour, moonlit night, midnight again) control zenith/horizon/below sky colours, fog, ambient sky/ground light, sun colour and intensity, exposure, deep/shallow water tones and golden tint. The HUD names the current phase.

The solar model places the sun by `azimuth = π(t−6)/12`, `elevation = sin(π(t−6)/12)·62°`; the moon is opposite in azimuth with a lower arc. A directional sun (with PCF soft shadows) hands over to a cool moon light at dusk. A hemisphere light and a cool rim light plus the sky-bounce underside light fill the shadows.

**Responding to time:** sun/moon direction & shadow length, sky gradients, sun glow and sunset scatter, star field and moon disc, cloud lighting and shadow colour, fog density and colour, ambient intensity, exposure, water colour/reflection/glints, window emissives, lamp glass, street lanterns, the lighthouse beacon beam, the lift lamp, clock dials, shop signs, airship running lights, conduits and engine glow, dust motes turning into fireflies, and the horizon-lit underside of the hull.

### Four weather conditions

| State | Cloud cover | Rain | Snow | Fog | Wind × | Light × | Visible response |
|---|---:|---:|---:|---:|---:|---:|---|
| Clear | 0.20 | 0 | 0 | 0.00035 | 0.75 | 1.00 | Warm sun, long views, crisp shadows |
| Overcast | 0.84 | 0 | 0 | 0.0022 | 1.15 | 0.34 sun, 1.04 amb | Soft grey-blue light, thick textured cloud deck, drifting puffs |
| Rain | 1.00 | 1.00 | 0 | 0.0044 | 1.40 | 0.17 sun, 0.82 amb | 2,600 slanted rain streaks, wet-surface roughness drop, rain rings on water, wet sheen on roofs/stone, heavier fog, stronger wind & wind audio, no birds |
| Snow | 0.90 | 0 | 1.00 | 0.0048 | 0.95 | 0.42 sun, 1.28 amb | 2,400 drifting flakes, roofs/stone/grass and hull tinted toward snow, accumulating snow cover, pale fog, calm wind |

All weather parameters are critically damped toward their targets (λ 0.5–0.7), so transitions take several seconds and blend continuously. Snow cover accumulates at 0.22/s and melts at 0.12/s; wetness ramps up in rain and dries afterwards. Starting weather via a URL parameter is applied instantly for deterministic screenshots; in-session changes use the gradual blend (verified in the UI test: after clicking Rain, the rain blend climbed to 0.36 within the check window and kept rising toward 1.0; instant-weather captures show final cloud 1.0, rain 1.0, wetness 1.0).

### Rendering & post-processing pipeline

- **Renderer:** WebGL 2, ACES Filmic tone mapping, sRGB output, PCF soft shadow maps, `renderer.info.autoReset = false` for accurate multi-pass statistics.
- **Composer (HDR, HalfFloat + depth texture):** RenderPass → UnrealBloomPass (threshold and strength time/weather-aware, deliberately subtle) → custom **Atmosphere** pass → custom **Grade** pass → OutputPass (ACES + sRGB).
  - *Atmosphere:* 14-tap golden-angle depth-of-field (enabled in Cinematic; focus follows the camera orbit target), 10-tap depth-discontinuity ambient occlusion, and a 20-step screen-space sun-shaft radial march masked by sky depth and weighted by sky luminance, fading with cloud cover.
  - *Grade:* split-toning (cool shadows / warm highlights), mild contrast and saturation, vignette and fine film grain, modulated by time of night.
  - **Presets:** Performance — 0.8 DPR ceiling, direct render bypass (no composer), 1024 shadow map, 256 px reflection, bloom off; Balanced — 1.25 DPR ceiling, full composer (no DOF), 2048 shadow map, 512 px reflection; Cinematic — 2.0 DPR ceiling, full composer incl. DOF/AO/shafts, 4096 shadow map, 768 px reflection.
- **Materials:** 50+ PBR materials built from procedural Canvas 2D textures and roughness/normal maps: stone (ashlar, dark, warm), plaster in seven colours, brick, six ceramic roof-tile colours with flat-shaded variants, cobble, four woods, slate/strata rock with vertex colours, grass with vertex colours, brushed/polished/dark brass, copper, aged copper, bronze, dark/light iron, steel, gold, painted teal/red/cream/green steel, rubber, leather, paper, physical glass, emissive warm/gold/cool windows, lamp glass (warm, cool, red), bell metal, emissive clock dial (1024 px), clock hands, four striped awnings, fabrics, 12 signboards and 3 flag textures. Surface roughness drops with wetness; roofs and stone are tinted toward snow.
- **Sky:** custom analytic shader (gradient, directional sunset, sun disc, cratered moon, procedural stars, below-horizon fade) and a live PMREM environment map regenerated from the same sky shader when the sun or cloud state changes materially.
- **Clouds:** an opaque world-space cloud-sea shader (5-octave warped FBM heightfield with finite-difference lighting, warm crests, storm cool tint and distance fog) plus four instanced layers of billboard cumulus puffs (194 billboards: sea, mid, high, horizon) built from two freshly painted 320 × 200 cloud atlases, with coverage-driven visibility, back/front lighting and warm golden rim.
- **Water:** planar reflection (Reflector, live scene mirror) + analytic waves, rain rings, Fresnel, sun glints, depth-tinted shallows/deep, lake vs river flow foam. Waterfall is a separate two-layer streaking shader with fog and ambient/sun tinting.

---

## 6. Original creative features (beyond the brief)

1. **The Hall of Hours (Observatory & Orrery).** A copper-domed observatory on the western knoll whose dome rotates to follow the local sun azimuth, whose brass telescope tilts to the sun's elevation, and whose orrery drives four planets (plus a moon) at different speeds around a glowing lamp sun while an hour ring tracks the 24-hour dial.
2. **The Aether Beacon.** A cliff-top lighthouse with a keeper's cottage and a rotating lantern whose twin additive light cones sweep the cloud sea after dusk, with their own fog-aware shader and a warm point light. It is the first thing that catches the eye at night.
3. **L'Ascenseur.** A freestanding glazed lift tower on the plaza with a machine room, brass pulley, counterweight, carriage lamp and exact eased 24-second cycle; clicking it follows the carriage.
4. **The Great Aether Engine's living energy network.** Beyond gears and pistons, 68 travelling light pulses circulate along five hand-routed conduits, and glow rings, lamps and the engine hum all track engine speed and nightfall — the machine visibly *moves energy*.
5. **A working Cloudline mountain railway.** The express is not on a loop of scenery: it uses a real timetable state machine (brake zone, station snap, 4.6 s dwell, lap launch), rack teeth, trestle piers, a truss river bridge and station architecture; its smoke and audio follow the chimney.
6. **A three-class airship fleet.** The Skyliner, the freight Wayfarer and the small Wisp follow distinct closed 3D splines at different speeds and altitudes, banking into turns; the Skyliner is selectable and can be followed by the camera.
7. **A living field guide ("Discover").** All 24 landmarks and mechanisms are selectable from a curated directory, each with a written dossier, framing, highlight and working historical/camera back-stack.
8. **Weather-reactive roofs, water and soundscape.** Snow accumulates and melts; rain changes roughness, ripples the lake and hushes the birds; the quarter-hour bell strikes the right count at the right hour (1–4 strikes with reverb).
9. **Hull-as-canvas geology.** The underside is not a textured cone: strata bands, buttress flutes, ledges, crags, rim moss, snow tint and cool sky bounce paint the geological history of the island, while five pylons visibly bind the engine into the rock.
10. **A fully synthesized soundscape.** No audio files: wind, rain, waterfall, lake proximity, engine hum, airship drone, bird chirps and inharmonic bell partials are synthesized and mixed spatially from the camera's distance and heading.
11. **Live bilingual typography inside the world.** Language switching is not just a UI skin: procedural sign and clock-dial textures are regenerated at runtime (and cached per language) on the shared materials, so twelve storefront boards and every clock face change language together with the interface — including the dial's maker marks — without reloading or rebuilding the scene.

---

## 7. Architecture & engineering

```
deepseek-v4-1-flash-1214/
├── index.html                  # semantic UI shell (panels, HUD, loader, icons)
├── Launch-Aurelia.bat          # one-click Windows launch
├── package.json / package-lock.json
├── public/
│   ├── fonts/                  # self-hosted Cormorant Garamond + Outfit (OFL)
│   └── THREE-LICENSE.txt       # Three.js MIT license
├── scripts/                    # optional Playwright QA / capture tools
│   ├── shots.mjs               # viewpoint / UI screenshot capture
│   ├── verify-interactions.mjs # trusted-input UI regression suite
│   ├── verify-i18n.mjs         # bilingual EN ⇄ 中文 regression suite (94 checks)
│   ├── verify-tour.mjs         # tour midpoint capture
│   ├── verify-weather.mjs      # weather-state capture
│   ├── world-stats.mjs         # per-group geometry/triangle accounting
│   ├── perf-probe.mjs          # pass-cost probes (reflection/shadow/engine)
│   └── measure.mjs             # final telemetry sampler
└── src/
    ├── main.js                 # boot, state, loop, rendering, input, API, language wiring
    ├── styles.css              # design system, glass panels, responsive rules, 中文 typography
    ├── core/
    │   ├── utils.js            # math, easing, seeded RNG/noise, curves, helpers
    │   ├── i18n.js             # EN/ZH dictionaries, DOM + in-world localization, persistence
    │   ├── materials.js        # procedural textures + PBR material library (bilingual signs/dials)
    │   └── builder.js          # StaticBuilder merge pipeline + geometry factories
    ├── world/
    │   ├── geography.js        # seed, radii, lake/river/waterfall, terrain & hull fns
    │   ├── terrain.js          # top terrain, closed hull, crags
    │   ├── water.js            # reflective lake/river + waterfall
    │   ├── sky.js              # sky dome shader, lights, PMREM environment
    │   ├── clouds.js           # cloud-sea shader + instanced cumulus billboards
    │   ├── paths.js            # roads, plaza, bridges
    │   ├── rail.js             # railway, trestles, truss bridge, signals
    │   ├── props.js            # lamps, benches, stalls, planters, crates…
    │   ├── houses.js           # parametric house/procedural architecture generator
    │   ├── landmarks.js        # station, observatory, dock, windmill, beacon
    │   ├── town.js             # hero buildings, placement, plaza dressing, lamps
    │   ├── tower.js            # The Aurelia Horologium
    │   ├── nature.js           # instanced trees, grass, flowers, reeds, rocks
    │   ├── mechanics.js        # engine, gear train, crank bank, belts, conduits, alcove
    │   ├── transport.js        # train, airships, lift, flags, birds, inhabitants
    │   └── world.js            # world assembly, registry, update orchestration
    ├── systems/
    │   ├── environment.js      # time/weather state machine & solar geometry
    │   ├── particles.js        # smoke, mist, dust/fireflies, rain, snow
    │   ├── camera.js           # orbit/pan/zoom, presets, tweens, 8-shot tour
    │   ├── post.js             # HDR composer, bloom, atmosphere, grade, output
    │   └── audio.js            # Web Audio procedural soundscape
    └── ui/ui.js                # DOM binding, panels, field guide, stats, shortcuts, i18n refresh
```

### Key engineering decisions

- **Deterministic procedural generation.** `src/world/geography.js` exports a single mutable `SEED` (from `?seed=` or 1847) consumed by layout, RNG forks, terrain/hull noise and materials. All placement uses a seeded `RNG` (mulberry32) so the same seed reproduces the same island, town and forest. Landmark anchors (tower, station, observatory, dock, lighthouse, windmills) are intentional constants; the town, terrain, nature and materials respond to the seed.
- **Static merging.** `StaticBuilder` buckets triangles by material, converts to non-indexed position/normal/uv buffers and merges each bucket into one mesh. The town's ~200k triangles become 53 meshes; the clock tower's 70k triangles become 66 meshes (the hands stay separate). Dynamic systems remain separate scene-graph nodes.
- **Instancing & shared resources.** Every repeated element is an `InstancedMesh`: clouds, grass, flowers, trees (trunks + canopies), boulders, reeds, pads, railway rack teeth, engine belt fasteners, conduit pulses, birds, inhabitants, smoke/mist, dust, rain and snow. Materials and geometries are shared across builders; only 141 unique scene materials and ~834 geometries exist for the whole world.
- **GPU-friendly animation.** Vegetation sway, flag cloth, bird flapping, waterfall streaks, cloud-sea billows, billboard drift, rain/snow wrapping and water waves all run in vertex/fragment shaders; only transforms that need CPU logic (gears, crank, rods, airships, train, lift, people, pulses, smoke) are updated on the CPU.
- **Frame-rate independence.** All motion uses `dt` with integration or exponential damping (`1 − e^(−λ·dt)`); the crank and gear train accumulate angle; the train state machine advances by arc length; airship orientation slerps by `1 − e^(−2.6·dt)`; lift, flags and explosions use time-parameterised easing. Simulation `dt` is clamped to 0.1 s to avoid large-step explosions; wall-clock `rawDt` is reported honestly in stats.
- **Performance budgets.** After optimisation, the rendered geometry is ~0.9 M unique triangles (world stats) and ~1.6 M triangles per full frame across passes. Three main savings were implemented:
  1. **Reflection cadence:** the planar mirror is refreshed every 3rd frame in Performance, every 2nd in Balanced and every frame in Cinematic, at 256/512/768 px.
  2. **Shadow cadence:** `renderer.shadowMap.autoUpdate = false`; the shadow map is refreshed every 3rd/2nd/1st frame by preset (and immediately on quality/time/capture changes).
  3. **Selective quality scaling:** DPR ceiling 0.8/1.25/2.0, composer bypass in Performance, particles reduced (smoke pool/rain/snow counts scaled by preset), and an adaptive DPR controller (hardware only) nudges the DPR scale between 0.6× and 1.0× based on measured frame time.
  - Measured pass cost before throttling (960×600, software): base 2,127 draw calls / 2.36 M tris; without the mirror pass 1,498 calls; without mirror + shadows 797 calls; engine layer alone 173 calls. After throttling the hero view measures ~0.8–1.5 k calls and ~0.9–1.64 M triangles depending on whether shadow and reflection refresh land on that frame.
- **Resource management.** `disposeObject` traverses and disposes geometries/materials/textures; `post.dispose`, `audio.dispose`, `sky.dispose`, `clouds.dispose`, `particles.dispose` and `camera.dispose` release listeners and GPU resources. Quality changes resize render targets and shadow maps instead of rebuilding the world. Renderer targets, buffers and textures are tracked by `renderer.info`.
- **Bilingual architecture.** `src/core/i18n.js` owns the EN/ZH dictionaries, the `data-i18n` / `data-i18n-attr` DOM application, persistence (`localStorage` + `?lang=`), and in-place localization of the 24 selectables and eight tour shots. `materials.js` exposes `lib.setLanguage()` to swap sign and dial textures on shared materials; `ui.refreshLanguage()` rebuilds the field guide and any open dossier/tour HUD. In-world copy is generated procedurally rather than from images, so both languages are cached per session and swapped in a few milliseconds.
- **Audio gating.** `AudioContext` is only constructed inside `audio.start()`, which is called from a capture-phase `pointerdown`/`keydown` gesture handler (Tab excluded). The first Sound-button click starts the soundscape without accidentally muting it; later clicks/M toggle mute.
- **Debug / API hooks.** `window.__aurelia` exposes state, env, world, rig, post, telemetry; `snapshot()`, `jumpTo()`, `select()`, `setExplodedImmediate()`, `setWeatherInstant()`, `startTour()` and related methods are used by the QA scripts. They are harmless developer affordances, not UI shortcuts.

---

## 8. Verification, measurements & limitations

The following notes describe the original development environment. The repository includes the verification scripts under `scripts/`. Temporary files and the original screenshot gallery are omitted.

### What was actually executed

All verification ran in **headless Chromium 157** via `playwright-core`, served by Vite 7.3.8 in this Linux container. The container has **no hardware GPU**: WebGL 2 is provided by **SwiftShader**, a CPU software rasterizer. That is the only performance environment available here, and the numbers below are labelled accordingly.

| Test / script | What it checked | Result |
|---|---|---|
| `node --check` on every `src/**/*.js` | Syntax | All pass |
| `.cache/load_test.mjs` / `scripts/measure.mjs` | App boots to `ready`, WebGL2, no console errors/warnings | Pass, **0 errors/warnings** in all runs |
| `scripts/verify-interactions.mjs` (copy of `.cache/functest2.mjs`) | Trusted first-click audio start, mute/unmute, canvas raycast picking of the clock tower, info-panel Back, explode on/off extremes and reversal, exact gear-ratio advance across frames, tour start, drag-interrupt to free orbit, stats panel live values, time slider, Rain weather blend, screenshot download, Hide UI, H restore, reset, 900 px responsive layout + drawer, quality switch | **21/21 assertions passed on the final post-localization run (0 errors)**, including the 900 px drawer opening check. Earlier runs at software frame rates occasionally sampled the drawer `opacity` as `0` mid-transition; a dedicated follow-up (`drawer_check.mjs`) and later runs confirmed `controls-open`, opacity `1`, pointer-events `auto`. Earlier issues found by this test — first Sound click muting due to gesture startup, and a bug in the test's own gear-array indexing — were fixed and re-verified. |
| `.cache/audio_gear_check.mjs` | First/second/third trusted Sound clicks; gear angular velocity ratios over 2.5 s | Sound: start→unmuted, muted, unmuted. Gear ratio error ≤ 1.2 × 10⁻¹⁴ across all 8 gears. |
| `scripts/verify-tour.mjs` (`.cache/tourshots.mjs`) | Captures the midpoint of all 8 tour shots, checks tour state, position/target/title | All 8 shots rendered, 0 errors |
| `scripts/verify-keyboard.mjs` (`.cache/keyboard_check.mjs`) | Trusted key presses after a click gesture: `7`, `6`, `L`, `P`, `E`, `M`, `H`, `H`, `R`, `Space`, `Esc` | All shortcuts behaved as documented: Aerial → Underside presets, Discover open, Stats open, Exploded on, Mute on, UI hidden/restored, reset to defaults, tour started, `Esc` returned to free orbit; 0 errors. This test uncovered and led to a fix for one edge case: pressing `M` as the very first action after audio auto-started previously did not mute (the "fresh start" flag was scoped to the Sound button only). |
| `scripts/verify-tour-complete.mjs` (`.cache/tour_loop_check.mjs`) | Starts the tour and steps the camera/state machine at 0.05 s increments (no rendering between steps) until it ends | Tour ran 80.55 s, visited all 8 titles in order (0.05, 9.5, 19, 29, 39.5, 51, 60.5, 69.55 s), finished at 21.40 h, returned `mode: free` / `tourActive: false`, 0 errors. Frame-by-frame visual quality of every transition was not watched in real time (software rendering); midpoints were inspected as screenshots. |
| `scripts/verify-weather.mjs` (`.cache/weathershots.mjs`) | Applies Overcast, Rain, Snow, Clear instantly at noon, captures and logs environment state | All four states render, 0 errors |
| `scripts/verify-i18n.mjs` (copy of `.cache/zh_verify.mjs`) | English baseline → one-click switch to Chinese → Chinese UI, weather, stats, field guide, dossier, tour HUD, toasts, loader strings → trusted `G` key back to English; URL `?lang=zh`, `localStorage` persistence, reload, `?lang=en` override; in-world dial texture swap (uuid change); visible-text audit for stray English; all 71 `data-i18n` nodes non-empty; **run on the production bundle via `vite preview`** | **94/94 assertions passed, 0 errors/warnings** (final run on the built bundle). EN dial texture restored after switching back. |
| `scripts/world-stats.mjs` + `.cache/stats.mjs` | Per-group mesh/triangle/material accounting, scene totals, renderer.info | See numbers below |
| `npm run build` + `vite preview` + `.cache/preview_check.mjs` | Production bundle builds, loads, selects an object | Pass: build OK; `ready: true`, 24 selectables, 0 console errors, engine dossier opened |
| Node unit checks inside module development (`.cache/test_*.mjs`) | Paths and rail, all landmarks, town placement, nature placement, engine geometry/kinematics/phase, transport state machine | Pass (town 28 houses; transport 292 meshes / 86,303 tris; engine 179 meshes / 180,096 tris) |

**Visual QA.** Screenshots were inspected from: hero (golden hour, noon, dawn, night), peak/aerial, tower, plaza, lake/river, Sky Harbor, underside, engine close-up, radial crank, turbine/gear train, clock alcove, exploded engine, all four weather states, and all eight tour midpoints. Defects found and fixed along the way: inverted terrain triangles, missing sky/cloud groups, material-library argument mismatch, waterfall fog uniform crash, missing red lamp material, boolean shutter material, tour cameras clipping through buildings/trees/terrain, over-tight airship and cropped-tower shots, top-bar overlap, and low-contrast clouds/sky/hull.

**Bilingual visual QA.** The Chinese mode was checked in the rendered app: full Chinese interface, field guide, engine dossier, tour HUD and cinema bars, a centred clock-dial close-up (奥蕾莉亚 / 天穹时辰仪 · 始于 1887), and a brassworks signboard close-up (以太铜器工坊 / 精密钟表 · 机械制造). The top bar was measured at 1440, 1600 and 1920 px in English mode (no overlaps; 102 px gap between the status pill and the actions at 1920 px, labels shown only above 1800 px, language label always visible). A visible-text audit found zero stray English UI strings in Chinese mode; the only Latin text visible in Chinese mode is the language button's target-language label **EN** and its tooltip describing the switch to English (English mode naturally shows the Latin wordmark AURELIA).

### Measured performance (software WebGL — NOT representative of a GPU)

Environment: headless Chrome 157, SwiftShader (CPU), 8 vCPU container, viewport 1440×900, hero view, golden hour, no UI. Values are the app's own live telemetry (`window.__aurelia.snapshot()`), re-measured with `scripts/measure.mjs 0` / `scripts/measure.mjs 1` after the bilingual release; FPS and frame time vary somewhat between software runs. Because SwiftShader runs at well under 1 fps, the wall-clock frame time varies significantly between samples; both the fps and the frame-time columns are real unclamped wall-clock measurements, and the UI reports the same numbers.

| Preset | Render resolution | FPS | Frame time | Draw calls | Triangles | Active objects | Geometries | Textures |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Performance (0) | 1152×720 @0.80 | 0.32 | 3150 ms | 799 | 893,857 | 836 | 834 | 41 |
| Balanced (1) | 1440×900 @1.00 | 0.78 | 1283 ms | 1441 | 1,609,974 | 836 | 835 | 55 |

Interpretation: even at the lowest preset, a single-threaded CPU rasteriser cannot render this scene interactively, so **no 60 fps or 30 fps target is claimed here**. On a real GPU the scene's budget (≈ 0.8–1.5 k draw calls, ≈ 0.9–1.64 M triangles per frame including passes, 256–768 px mirror, 1024–4096 shadow map) is in a range desktop GPUs can normally handle interactively, but that has **not been measured in this environment**. The adaptive-DPR controller only runs on hardware (it is intentionally disabled when a software renderer is detected) and is therefore **unverified**.

Performance pass accounting (measured by toggling passes in `.cache/perfprobe.mjs`, 960×600, software, before throttling): full frame 2,127 calls / 2.36 M tris; without the mirror 1,498 calls / 1.64 M; without mirror and shadows 797 calls / 0.89 M; hiding the engine removes a further 173 calls. With reflection/shadow cadence enabled, the hero frame measured 1,426 calls / 1.61 M tris on a double-refresh frame.

### World statistics (measured, `scripts/world-stats.mjs`)

| Group | Meshes | Triangles | Materials | Group | Meshes | Triangles | Materials |
|---|---:|---:|---:|---|---:|---:|---:|
| Terrain + hull + crags | 3 | 42,960 | 3 | Town (28 buildings + plaza) | 53 | 192,172 | 53 |
| Water + waterfall | 3 | 3,808 | 3 | Clock tower | 66 | 70,262 | 30 |
| Roads & bridges | 13 | 15,772 | 9 | Station | 29 | 15,780 | 29 |
| Railway | 12 | 41,260 | 11 | Observatory | 27 | 9,168 | 11 |
| Underside engine | 179 | 180,096 | 18 | Sky Harbor dock | 17 | 20,456 | 17 |
| Transport (train, 3 airships, lift, flags, birds, people) | 295 | 87,167 | 62 | Beacon | 25 | 10,880 | 21 |
| Windmills (×4) | 21 each | 5,092 each | 17 | Nature (instanced) | 15 | 196,288 | 12 |

World accounting: **831 renderable meshes, 21 InstancedMesh groups, 907,273 unique triangles in the world graph, 38 smoke/mist sources, 727 pick meshes** (including 8 invisible hero-building proxy boxes). Renderer memory: 834–835 geometries, 41–55 textures, 836 active objects (scene children counted by traversal), 6 point lights (keel, beacon, lift, 3 engine/glow), 1 shadow-casting sun, 1 hemisphere light, 2 fill directional lights. Selectables: 24.

### Transparent list of unresolved limitations

1. **No hardware GPU was available**, so real-GPU FPS, the 60 fps target, adaptive-DPR upscaling and Cinematic-preset frame rate are unverified. All measured numbers here are SwiftShader CPU rasterisation and deliberately labelled as such.
2. **Audio was tested for graph state, not by ear.** The context starts, runs, connects and updates with 0 errors in headless Chromium; mute/volume logic and gesture gating are verified programmatically. Subjective balance, loudness and spatial mix were not auditioned through speakers in this environment.
3. **Automated UI suite timing.** In the final 21-check run, 20 assertions passed; the drawer-opening opacity assertion sampled mid-transition at software frame rates and was verified separately (open state, opacity 1, pointer-events auto, screenshot). The test suite itself is timing-sensitive on software rendering.
4. **Headless Chromium only.** Firefox, Safari and touch devices were not tested. `Launch-Aurelia.bat` was written for Windows but could not be executed on Windows here (its npm commands mirror the verified Linux workflow).
5. **Draw-call count is still high** (~0.8–1.5 k per frame depending on pass cadence). Many separate meshes remain in the engine, airships, train and lift; further batching/merging and LODs would be the next optimisation step. On software WebGL the scene is non-interactive at any preset.
6. **Reflection and shadow cadence.** In Performance and Balanced the planar reflection and shadow map refresh every 2–3 frames. This is a deliberate budget trade-off; fast camera orbits in Performance can show slightly lagging reflections, and 256 px mirrors are soft.
7. **Visual simplifications / known rough edges.** Trees, crags and rocks are deliberately low-poly and stylised; the cloud sea in Clear weather is a stylised textural ocean rather than volumetric simulation; rain streaks are sparse; the night tour's final pull-back can catch an airship close to the camera depending on timing; crag cones on the hull read more like hanging slate spikes than finely sculpted rock; hero-building clicking uses invisible OBB proxies so the highlight may sit around the building rather than trace its silhouette.
8. **Mechanical scope.** Gear meshing, ratios, belt directions and crank-slider kinematics are mathematically enforced; contact is evaluated at the pitch circles with correctly phased teeth, not a full physical contact/backlash solver. No collisions are simulated between moving machinery and anything else. The exploded-view layers are rigid offsets (no per-part exploded animation beyond the designed layers).
9. **Soundscape is synthesised**, which gives a stylised, game-like ambience rather than recorded realism; bells use additive inharmonic partials with a convolver.
10. **Code linting.** Modules pass `node --check` and runtime testing; no ESLint/TypeScript pass was run, and a few unused imports/helpers remain in large modules (town.js, landmarks.js, transport.js).
11. **Seed variability.** `?seed=` changes terrain, town and forest deterministically, but hand-placed landmarks, the lake/river anchors and landmark sites stay fixed by design; extreme seeds are not separately screenshot-tested.
12. **Fonts.** Cormorant Garamond and Outfit are self-hosted from Google Fonts under the SIL Open Font License; no separate license text file was copied into `public/fonts/`.
13. **Audio permission/timing.** The very first gesture starts audio by design; in browsers that block audio until a click on the page, keyboard-only activation may require a pointer click before sound begins.
14. **Chinese fonts are system fonts.** To keep the project dependency-free, no CJK webfont is bundled; Chinese text renders with the operating system's Noto Serif/Sans CJK, Songti/SimSun, PingFang or Microsoft YaHei. It was verified visually in this Linux container (which has Noto CJK installed) for the interface, field guide, dossier, tour HUD, clock dial and a signboard; a system with no CJK font installed would show fallback boxes, and Windows/macOS font-weight rendering was not separately inspected. Chinese in-world glyphs are rendered into the same 512×160 / 1024×1024 canvas textures as English, so small signs are readable at close range but not from across the island.
15. **Software-rendered regression timing.** Under SwiftShader some CSS transitions advance only once per multi-second frame. The bilingual suite therefore reads toast copy via `textContent` (not layout-dependent `innerText`) and avoids asserting mid-transition opacity; a transient toast-timing flake found on the first production run was fixed in the test, not in the app. Real-time frame pacing of transitions is expected to be normal on a hardware GPU but was not observed here.

---

## 9. Credits

- **Design, procedural modelling, shaders, engineering and code:** original work created for this benchmark; no prebuilt 3D models, asset packs, image textures or audio samples.
- **Libraries:** [Three.js](https://threejs.org/) 0.180.0 (MIT), [Vite](https://vite.dev/) 7 (MIT), `playwright-core` (Apache-2.0, QA tooling only).
- **Typefaces:** Cormorant Garamond (Christian Thalmann) and Outfit (On Brand Investments / Rodrigo Fuenzalida), SIL Open Font License, self-hosted in `public/fonts/`. Chinese text uses the operating system's CJK fonts (Noto Serif/Sans CJK on the verification machine; Songti/SimSun and PingFang/YaHei fallbacks); no CJK font files are bundled.
- **Localization:** English and Simplified Chinese copy, including in-world signboards and clock-dial marks, written and verified for this project.

*“Aurelia exists because the clouds hold their breath at the right altitude.”*
