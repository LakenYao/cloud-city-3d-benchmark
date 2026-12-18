> **[Explore the city in 3D · 在线体验云端之城](https://lakenyao.github.io/cloud-city-3d-benchmark/)** · [Codex source](src/) · [Controls and build guide](GUIDE.md) · [Original prompt](PROMPT.md)
>
> Drag to orbit, scroll to zoom, or press **T** for a guided tour. Press **E** to inspect the engine. The scene runs in a WebGL 2 browser.

---

# The City Above the Clouds — Ultimate 3D Creative Benchmark

You are an elite creative technologist, award-winning art director, 3D modeling artist, mechanical engineer, cinematographer, mathematics expert, and senior WebGL developer.

Your mission is to create an extraordinary, fully interactive, real-time 3D experience titled **“THE CITY ABOVE THE CLOUDS”**.

Design and build a breathtaking miniature floating civilization suspended above an endless ocean of clouds, powered by an intricate mechanical civilization hidden beneath its surface.

This project is a comprehensive benchmark of your artistic taste, creativity, spatial intelligence, mathematical reasoning, procedural modeling, engineering knowledge, physical simulation, programming ability, and attention to detail.

Push your capabilities as far as possible.

You have complete creative freedom within the following requirements. Make every artistic and technical decision independently.

## 01. Artistic Vision & Creative Direction

Create a visually extraordinary world that feels handcrafted, imaginative, sophisticated, and emotionally engaging.

### Environmental Influences

- Whimsical fantasy architecture
- Victorian-inspired mechanical engineering
- Elegant retro-futuristic technology
- Miniature diorama craftsmanship
- Cinematic environmental storytelling
- Rich natural landscapes
- Sophisticated industrial design
- A sense of wonder, discovery, and peaceful isolation

Establish a cohesive visual identity through deliberate color palettes, architectural language, material selection, lighting, scale, composition, and environmental details.

The initial camera view must be carefully art-directed to create an immediate visual impact.

### Composition Requirements

- A clearly defined focal point
- Strong foreground, middle ground, and background separation
- A recognizable and memorable silhouette
- Intentional use of negative space
- Balanced visual complexity
- A coherent hierarchy of primary and secondary details
- Visually interesting elements at multiple viewing distances

The experience should feel like discovering a miniature world that continues to exist independently of the viewer.

## 02. World Design & Environmental Architecture

Design a richly detailed floating island with a believable geographical structure and a distinctive architectural identity.

The island must contain the following elements.

### A. Central Landmark

Create an iconic architectural centerpiece that defines the identity of the entire civilization.

The clock tower must include all of the following features.

- A sophisticated mechanical clock tower
- Multiple interconnected architectural levels
- A functional clock face with moving hands
- Exposed mechanical components
- Decorative structural details
- Balconies, staircases, windows, railings, and rooftops
- A distinctive silhouette visible from a distance

### B. Residential & Commercial Districts

Create a small but believable settlement with the following features.

- Individually designed houses
- Workshops and industrial buildings
- Narrow streets and winding pathways
- Elevated walkways and bridges
- Small plazas and gathering areas
- Shops, signs, awnings, and street furniture
- Chimneys, water tanks, antennas, and utility structures
- Gardens, fences, benches, and decorative objects

Avoid repetitive copy-and-paste architecture.

Introduce procedural variation while maintaining visual coherence.

### C. Natural Environment

The natural environment must include the following features.

- Layered geological formations
- Irregular terrain and exposed rock strata
- Grass, flowers, shrubs, and individually varied trees
- A river or interconnected water system
- A lake or reflecting pond
- Waterfalls cascading into the clouds
- Small natural details that reward close inspection

The terrain should feel organically formed, with believable transitions between architecture and nature.

### D. Transportation Network

Design an interconnected transportation system with the following features.

- Flying airships
- A miniature railway or suspended transportation system
- Bridges supported by believable structural elements
- Landing platforms and docking stations
- Moving vehicles following carefully designed paths
- Mechanical lifts or elevators

Every major structure should have a believable purpose.

## 03. Procedural 3D Modeling & Geometric Complexity

**All primary 3D assets must be generated programmatically.**

Demonstrate advanced understanding of computational geometry and procedural modeling.

Choose appropriate techniques from the following examples.

- Custom `BufferGeometry`
- Parametric surfaces
- Extruded geometry
- Bézier curves
- Catmull-Rom splines
- Lathe geometry
- Procedural mesh generation
- Noise-based terrain generation
- Custom vertex manipulation
- Instanced geometry
- Hierarchical transformations
- Procedural architectural generation

Model objects with carefully considered proportions, thickness, structural connections, and surface details.

### Examples of Geometric Details to Model

- Beveled edges
- Window frames
- Roof tiles
- Structural beams
- Bolts and rivets
- Pipes and cables
- Mechanical joints
- Decorative trim
- Support structures
- Detailed gear teeth

The world must remain visually convincing from every direction, including underneath the floating island.

Avoid excessive reliance on primitive geometry.

Do not disguise incomplete models using fixed camera angles, opaque scenery, excessive fog, or inaccessible viewpoints.

## 04. Mechanical Engineering & Physical Simulation

The underside of the floating island must reveal a magnificent mechanical engine that appears capable of sustaining the entire civilization.

Design an interconnected mechanical system that incorporates the following components.

- Large rotating gears
- Smaller transmission gears
- Gearboxes
- Crankshafts
- Connecting rods
- Reciprocating pistons
- Flywheels
- Rotating turbines
- Propellers
- Suspension mechanisms
- Energy conduits
- Pressure chambers
- Moving belts and pulleys
- Mechanical support frames

Mechanical components must be meaningfully connected.

Demonstrate mathematical and engineering accuracy.

### Requirements

1. Meshing external gears must rotate in opposite directions.
2. Gear angular velocities must follow their tooth-count ratios.
3. Gear teeth must align with plausible pitch radii and spacing.
4. Pistons and connecting rods must follow mechanically coherent crank-slider kinematics.
5. Rotating shafts and attached components must remain aligned.
6. Mechanical assemblies must have believable pivot points.
7. Moving parts should avoid obvious interpenetration.
8. Motion must remain consistent across different frame rates.
9. Changes in engine speed must propagate through connected mechanical components.
10. The machinery should visually communicate how energy moves through the system.

Include an interactive mechanical inspection mode that allows the user to observe the internal operation of the engine.

Implement an animated exploded-view feature that separates mechanical assemblies into understandable layers and smoothly reconstructs them into their original positions.

## 05. Advanced Lighting, Materials & Rendering

Create a cinematic rendering pipeline using modern real-time graphics techniques.

Give each of the following materials a distinct appearance.

- Brushed brass
- Polished copper
- Aged bronze
- Painted steel
- Dark iron
- Natural wood
- Rough stone
- Glass
- Water
- Fabric
- Vegetation
- Ceramic roof tiles

Use physically based rendering where appropriate.

### Material and Rendering Properties to Control

- Roughness
- Metalness
- Transparency
- Transmission
- Reflections
- Emissive surfaces
- Surface variation
- Procedural textures
- Environmental lighting
- Color management
- Tone mapping

Implement the following high-quality visual effects where performance permits.

- Dynamic soft shadows
- Ambient occlusion
- Atmospheric scattering
- Subtle bloom
- Depth of field
- Volumetric-looking clouds
- Atmospheric perspective
- Water reflections
- Animated water surfaces
- Light shafts
- Floating dust particles
- Water mist
- Specular highlights

Maintain a sophisticated balance between realism and stylization.

Avoid excessive bloom, oversaturation, crushed shadows, uncontrolled reflections, and distracting post-processing.

Every visual effect should serve the artistic composition.

## 06. Dynamic Day-Night Cycle & Weather System

Implement a continuous, adjustable 24-hour day-night cycle.

The environment must transition smoothly through the following stages.

- Early dawn
- Golden sunrise
- Bright morning
- Midday
- Late afternoon
- Golden hour
- Sunset
- Blue hour
- Moonlit night
- Midnight

The following elements must respond to the time of day.

- Sun position and direction
- Shadow direction and length
- Sky gradients
- Cloud coloration
- Atmospheric density
- Ambient illumination
- Water appearance
- Building illumination
- Street lighting
- Window lighting
- Mechanical illumination

At night, the world should transform into a warm and inviting civilization surrounded by a vast, cool-toned atmosphere.

Implement at least four distinct weather conditions.

1. Clear skies
2. Overcast skies
3. Rain and mist
4. Snowfall

Weather changes must affect multiple environmental properties.

For example, rain should influence cloud coverage, lighting, surface appearance, visibility, and particle behavior.

Weather transitions must be gradual and visually believable.

## 07. Animation & Living World Simulation

Create a world that feels continuously alive.

Coordinate the following animations across the world.

- Windmills rotating in response to wind
- Mechanically synchronized gears
- Moving clock hands
- Airships navigating smooth three-dimensional flight paths
- Trains traveling along tracks
- Elevators moving between platforms
- Chimneys emitting animated smoke
- Flags responding to wind direction
- Trees and vegetation swaying naturally
- Water flowing through rivers and waterfalls
- Birds moving in small flocks
- Clouds drifting across multiple depth layers
- Small inhabitants moving through the environment
- Lights gradually switching on after sunset
- Subtle floating motion of the entire island

Use appropriate mathematical techniques, including interpolation, procedural noise, spring dynamics, spline-based motion, particle systems, state machines, and physically motivated animation.

Avoid synchronized repetition across unrelated objects.

Introduce natural variations in timing, speed, scale, and behavior.

All animations must be frame-rate independent.

The world should remain interesting even when the user provides no input for several minutes.

## 08. Cinematography & Camera System

Design a professional camera system that makes the experience feel like an interactive cinematic production.

### Required Camera Features

- Smooth orbital camera controls
- Zooming and panning
- Adjustable camera distance
- Automatic cinematic camera movement
- Object-focused camera transitions
- Close-up mechanical inspection
- Aerial overview
- Ground-level exploration
- Underside exploration
- A camera reset function

Create an automatic cinematic tour containing at least six carefully composed camera sequences.

### Suggested Sequences

1. Emerging through the clouds toward the floating island.
2. Revealing the central clock tower at sunrise.
3. Flying between buildings and across bridges.
4. Following an airship through the surrounding atmosphere.
5. Descending beneath the island to reveal its mechanical heart.
6. Pulling back to reveal the illuminated civilization at night.

Use smooth camera acceleration, deceleration, quaternion interpolation, and carefully planned trajectories.

Avoid abrupt movement, clipping through geometry, excessive camera rotation, and disorienting transitions.

The user must be able to interrupt the cinematic tour and regain manual control at any moment.

## 09. User Interface & Interaction Design

Design a refined, minimal, professional interface that complements the visual language of the world.

The 3D scene must remain the primary visual focus.

Provide intuitive controls for the following settings and actions.

- Time of day
- Day-night cycle speed
- Weather conditions
- Wind strength
- Mechanical engine speed
- Animation speed
- Camera mode
- Cinematic tour
- Exploded mechanical view
- Environmental lighting
- Graphics quality
- Sound volume
- Fullscreen mode
- Screenshot capture
- Interface visibility
- Resetting the experience

Implement interactive object selection.

When the user selects a major landmark or mechanical component, the interface must perform the following actions.

- Highlight the selected object elegantly.
- Move the camera toward it smoothly.
- Display a concise contextual information panel.
- Provide a way to return to the previous viewpoint.

Use thoughtful typography, spacing, iconography, transitions, micro-interactions, and responsive layouts.

Include keyboard shortcuts and mouse interactions.

**Every visible interface control must perform its intended function.**

Provide a distraction-free presentation mode that hides all UI.

## 10. Audio & Immersive Experience

Create a layered environmental soundscape using the Web Audio API or an equivalent approach.

### Suggested Sound Sources

- Wind
- Distant mechanical humming
- Rotating machinery
- Clock tower bells
- Flowing water
- Rain
- Birds
- Airship engines

Where practical, implement spatial audio that changes according to the camera position and distance from sound sources.

Audio must begin only after a user interaction.

Provide mute and volume controls.

The soundscape should enhance immersion without overwhelming the visual experience.

## 11. Technical Requirements & Software Architecture

Use the following technology stack.

- Three.js
- WebGL 2
- JavaScript or TypeScript
- HTML5
- CSS3
- GLSL shaders where appropriate
- Vite or an equivalent lightweight development environment

Organize the following systems into maintainable modules.

- Scene management
- Procedural geometry
- Architectural generation
- Terrain generation
- Mechanical simulation
- Materials and shaders
- Lighting
- Weather
- Animation
- Particle systems
- Camera management
- Audio
- User interaction
- Performance optimization

Use deterministic procedural generation with a configurable random seed to ensure reproducible results.

Implement appropriate resource management and cleanup.

Avoid unnecessary dependencies, excessive global state, duplicated logic, and fragile implementation shortcuts.

The complete project must run locally in a modern desktop browser.

## 12. Performance Optimization

Balance visual quality with real-time performance.

### Optimization Techniques to Consider

- Instanced rendering
- Geometry batching
- Shared geometries and materials
- Frustum culling
- Level of detail
- Adaptive pixel resolution
- Efficient particle systems
- Shadow optimization
- Shader optimization
- Object pooling
- GPU-friendly animation
- Efficient scene graph management

Provide three graphics presets.

- Performance
- Balanced
- Cinematic

Target **60 FPS** on capable desktop hardware, with a practical fallback targeting **30 FPS** on less powerful devices.

Include an optional developer statistics panel that displays the following data.

- Current FPS
- Frame time
- Draw calls
- Triangle count
- Active objects
- Geometry count
- Texture count
- Current graphics preset

Display actual measured values.

**Do not fabricate performance statistics or benchmark results.**

## 13. Originality & Creative Intelligence

Introduce at least five original creative features that have not been explicitly requested in this prompt.

These features should demonstrate independent artistic judgment, technical ingenuity, imagination, and environmental storytelling.

### Examples of Suitable Creative Directions

- A hidden mechanical observatory
- A miniature astronomical instrument
- A mysterious floating satellite island
- An unusual transportation mechanism
- A secret underground workshop
- A weather-responsive architectural structure
- An ecological system with interacting elements

Develop your own original ideas.

The world should reward curiosity and exploration.

Give the civilization a subtle internal history, functional identity, and recognizable culture through visual design.

## 14. Strict Constraints

The following constraints are mandatory.

- No downloaded or prebuilt 3D models.
- No external 3D asset libraries.
- No AI-generated images used as substitutes for 3D geometry.
- No pre-rendered videos used to simulate real-time rendering.
- No static screenshots presented as interactive experiences.
- No flat illustrations used to imitate the main environment.
- No intentionally inaccessible areas hiding incomplete geometry.
- No placeholder buildings or unfinished primary models.
- No fake interactions.
- No decorative buttons without functionality.
- No fabricated simulation or performance data.
- No hardcoded animations presented as calculated physics.
- No reliance on external paid services or API keys.

Procedural textures, generated environment maps, custom shaders, mathematical noise functions, and procedurally generated audio are permitted.

All primary visual and mechanical elements must be generated through original executable code.

The final experience must be genuinely three-dimensional, interactive, and rendered in real time.

## 15. Implementation, Testing & Delivery

Complete the entire implementation independently.

Do not stop after producing a concept, design document, wireframe, basic prototype, or implementation plan.

### Development Process

1. Establish the artistic direction.
2. Design the world and scene architecture.
3. Implement the procedural modeling systems.
4. Construct the environment.
5. Implement the mechanical simulation.
6. Develop the materials and rendering pipeline.
7. Implement animation and environmental systems.
8. Build the interaction and camera systems.
9. Integrate the user interface.
10. Run the application.
11. Inspect the rendered result from multiple viewpoints.
12. Identify and correct visual and technical defects.
13. Optimize performance.
14. Verify the requested functionality.
15. Deliver the finished experience.

Where execution tools are available, launch the application, inspect the actual rendered output, test all major interactions, and resolve errors before declaring completion.

### Minimum Verification Checklist

- [ ] The application launches successfully.
- [ ] The scene renders without critical console errors.
- [ ] The environment is complete from multiple camera angles.
- [ ] Camera controls remain functional.
- [ ] Mechanical animations remain synchronized.
- [ ] Weather and time transitions function correctly.
- [ ] The exploded view can be reversed without cumulative drift.
- [ ] All visible controls work.
- [ ] The application remains stable during extended operation.
- [ ] Window resizing does not break the interface.
- [ ] Performance statistics reflect actual measurements.

### Required Deliverables

- [ ] Complete runnable source code.
- [ ] All necessary project files.
- [ ] Dependency configuration.
- [ ] A one-click Windows launch script.
- [ ] Clear installation and execution instructions.
- [ ] A concise technical architecture overview.
- [ ] A summary of implemented features.
- [ ] Actual performance measurements when available.
- [ ] A transparent list of unresolved limitations.
- [ ] Screenshots from at least four distinct viewpoints when rendering and screenshot tools are available.

If your environment cannot execute or inspect the application, clearly identify which results remain unverified.

**Never claim that a feature has been tested when it has not.**

## 16. Evaluation Criteria — 100 Points

Your final submission will be evaluated using the following standardized scoring system.

| No. | Criterion | Points |
| --- | --- | ---: |
| 01 | Visual Impact and First Impression | 10 |
| 02 | Artistic Direction and Aesthetic Quality | 12 |
| 03 | Procedural 3D Modeling and Geometry | 15 |
| 04 | Spatial Composition and World Design | 10 |
| 05 | Mathematical and Mechanical Accuracy | 10 |
| 06 | Lighting, Materials, and Rendering | 10 |
| 07 | Animation and Environmental Simulation | 8 |
| 08 | Creativity and Originality | 7 |
| 09 | Interaction and User Experience | 5 |
| 10 | Software Architecture and Code Quality | 5 |
| 11 | Performance and Stability | 4 |
| 12 | Completeness and Functional Reliability | 4 |
| | **Total** | **100** |

### Additional Evaluation Rules

- A submission that cannot launch receives zero functional reliability points and cannot score above 30 overall.
- A submission that uses pre-rendered imagery to imitate the required real-time 3D world cannot score above 20 overall.
- A submission with fabricated performance measurements or false claims of completed testing incurs a 15-point penalty.
- Missing functionality will be evaluated according to its actual implementation status.
- Visual quality will be evaluated from multiple viewpoints, including close-up and underside inspection.
- Code length will not be considered a measure of quality.

## 17. Final Directive

Treat this project as a flagship demonstration of your highest creative and technical capabilities.

Imagine that your work will be displayed alongside projects created by the most advanced AI systems in the world and judged anonymously by professional artists, engineers, designers, programmers, and independent observers.

Create something that makes the viewer want to explore.

Every detail should feel intentional.  
Every mechanism should feel believable.  
Every movement should feel natural.  
Every composition should feel carefully considered.

Prioritize a cohesive, beautiful, functional, and technically impressive experience.

When resources are limited, preserve the quality of the core world, geometry, mechanical simulation, lighting, and camera experience before adding secondary features.

Do not ask me to make routine implementation decisions.  
Do not wait for intermediate approval.  
Do not substitute explanations for implementation.

Use your independent judgment.  
Demonstrate your creativity.  
Demonstrate your engineering intelligence.  
Demonstrate your artistic taste.

**Build a world that feels alive.**

**Begin implementation immediately.**
