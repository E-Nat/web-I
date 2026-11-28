# NEXORA VISIONARY — Minecraft Creeper Digital Experience

A unique, premium, and iconic **Minecraft Creeper-inspired creative brand experience** built with **Angular 22 (Standalone Components + Signals)**, **Three.js WebGL 3D**, and an authentic **Dual-Contrast Minecraft Voxel Design System**.

---

## 💥 Visual Identity & Creeper Aesthetics

**NEXORA VISIONARY** is a specialized creative technology laboratory drawing direct inspiration from the iconic Minecraft Creeper, plush merchandise, and vibrant gaming aesthetics.

### Creeper Color Foundation
- **Primary Green** (`#65B82E`) — Iconic Creeper skin voxel green
- **Bright Lime** (`#8FE34B`) — Luminescent Creeper highlights & active energy
- **Dark Forest Green** (`#183D19`) — Shadow voxels & border framing
- **Deep Forest** (`#102610`) — Dark Mode background & atmospheric depth
- **Creeper Black** (`#101510`) — Iconic stepped pixel mouth and eye voxels
- **Light Lime** (`#C5F5A1`) — Soft tactile accents & hover glows
- **Snow White** (`#F5F8F1`) — Clean whitespace & Daylight Meadow Mode

---

## 🟩 Interactive 3D Minecraft Creeper

The hero centerpiece features an authentic 3D procedural Minecraft Creeper built in Three.js:

- **Procedural Canvas Voxel Skin**: 8x8 mottled camouflage texture generator with the iconic black 2x2 eyes and stepped frowning mouth.
- **Dynamic Gaze Tracking**: The Creeper's head smoothly tracks cursor coordinates across the screen (`lookAt`).
- **Synchronized 4-Leg Gait**: Four independent corner legs walk with alternating pendulum physics.
- **Volatile Swell Reaction ("Sssss...!")**: Clicking the Creeper or pressing the HUD button triggers a dramatic scale expansion, luminescent body flash, and emerald/lime particle dispersion.
- **Orbiting Voxel Blocks**: Floating TNT block, Emerald block, Diamond block, and Grass block revolving around the Creeper.
- **Voxel Floor Grid**: Minecraft block grid reflecting green atmospheric lighting.

---

## 🏛️ Website Experience Sections

1. **Floating Minecraft HUD Navigation Bar**:
   - Iconic Creeper face emblem with pulsing lime eyes.
   - Links: `Spawn`, `Manifesto`, `Creations`, `Biome Labs`, `Chronicles`, `Field Notes`, `Transmit`.
   - Minecraft inventory slot buttons for Biome Mode toggle (Deep Forest 🌲 vs. Daylight Meadow ☀️) and Audio FX.
   - Responsive mobile drawer menu.

2. **Hero Section ("The Creeper Core")**:
   - Status badge: `CREEPER_ENGINE // CHARGED & NOMINAL`.
   - Headline: *"BUILD. EXPLODE. INVENT THE NEXT DIGITAL REALM."*
   - Interactive 3D Creeper character that watches your cursor.
   - Minecraft stone/green beveled CTA buttons.

3. **Creeper Manifesto ("Quiet Precision. Volatile Creative Impact.")**:
   - Editorial card featuring the Creeper Mascot composition, philosophy quote, and studio principles (*01 // STEALTH PRECISION*, *02 // VOLATILE CREATIVITY*, *03 // UNCOMPROMISING PIXEL PERFECTION*).

4. **Flagship Creations (Selected Biome Worlds)**:
   - Interactive biome cards:
     - **Windmill Haven Kinetic Biome** (Plains Biome • Architecture)
     - **Frostpeak Glacial Citadel** (Snowy Slopes • Celestial Engine)
     - **Sakura Grove Blossom Pavilion** (Cherry Grove • Particle Simulation)
     - **Nether Forge Molten Core** (Nether Wastes • Real-Time Telemetry)
   - Filter tabs, block count estimates, live world launches, and an inspection lightbox modal.

5. **Biome Labs (Voxel Engineering & Crafting Tiers)**:
   - Disciplines categorized by Minecraft tiers: *Emerald Tier* (3D & Shaders), *Redstone Tier* (Reactive Signals), *Diamond Tier* (Kinetic Motion), *Obsidian Tier* (Edge Cloud), and *Lapis Tier* (Pixel Design Systems).

6. **World Chronicles (Advancements & Milestones)**:
   - Interactive advancement timeline tracking territorial deployments with Minecraft block icons (Emerald Block, Beacon, Redstone Wire, Crafting Table).

7. **Redstone Field Notes (Research & Papers)**:
   - Technical papers covering the Creeper swell physics, dominant green contrast theory, and Redstone Signals architecture in Angular 22.

8. **Spawn Station (Commission Form)**:
   - Interactive Minecraft transmission form to dispatch custom world briefs directly to the Creeper Spawn station.

---

## 🚀 Running the Application

```powershell
# 1. Start development server:
npm start

# 2. Or instant preview server:
npm run preview
```
Visit **`http://localhost:4200/`** (or `http://localhost:4300/` for preview).

### Building for Production
```powershell
npm run build
```
Optimized production output is compiled to `dist/blockfolio-app/browser/`.
