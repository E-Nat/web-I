# Blockfolio — Creative Minecraft Portfolio Website (Angular)

An authentic, pixel-perfect recreation and implementation of the **Blockfolio** Minecraft-themed creative portfolio website built with modern **Angular 22 (Standalone Components + Signals)**.

---

## 🌟 Visual & Structural Features

1. **Immersive Minecraft Framing**:
   - The central showcase card floats over a panoramic Minecraft voxel landscape.
   - Rounded card with soft ambient drop shadows and subtle border lighting.

2. **Header & Navigation**:
   - 3D Isometric Grass Block logo with hover tilt and shadow.
   - Navigation links: `Home`, `Projects`, `About`, `Journal`, `Contact`.
   - Audio effects toggle button (synthesizes nostalgic 8-bit / wooden block sounds via Web Audio API).
   - "Let's Build ↗" primary CTA pill button opening an interactive inquiry modal.

3. **Hero Section**:
   - Tagline: `A CREATIVE PORTFOLIO`.
   - Headline: `Build Create Explore 🌿` with pixel font and animated floating leaf.
   - Description paragraph.
   - Action buttons: "Explore Projects →" (smooth scroll) & "Watch Reel" (opens cinematic showcase modal).
   - High-definition Minecraft landscape artwork featuring the cliffside explorer, dog, castle, and waterfall.

4. **About Me Section**:
   - Overlapping visual cards: Illuminated cozy wooden cabin with warm lanterns + floating Creeper mascot card with gentle tilt.
   - Tagline: `ABOUT ME`.
   - Heading: `A Creative Builder`.
   - Description & interactive "Know More →" button.
   - Subtle pixelated pickaxe watermark in the background.
   - Builder stats tracker: Hours Built, Biomes Mastered, Blocks Placed.

5. **Featured Projects Showcase**:
   - Header with flanking separator rules: `FEATURED PROJECTS`.
   - Interactive carousel cards:
     - **Windmill Haven** (Plains Biome • Architecture)
     - **Frostpeak Fortress** (Snowy Slopes • Citadel)
     - **Sakura Grove Sanctuary** (Cherry Grove • Zen Pavilion)
     - **Nether Forge Sanctuary** (Basalt Deltas • Nether Citadel)
   - Circular next button (`→`) and modal inspection on card click.

6. **Quote / Callout Banner**:
   - Giant green quotation mark `“`.
   - Headline quote: *"Build small ideas into big worlds. —"* in pixel typography.
   - Panoramic mountain landscape vista.

7. **Design System / Style Guide Footer**:
   - **Color Palette**: 5 color chips (`#6BAF5D`, `#B57A4E`, `#F5E6D3`, `#A7D8FF`, `#F9FAFB`) with interactive click-to-copy hex codes and toast alert!
   - **Typography**: Minecraftia (`Pixelify Sans`) for Headings, `Inter` for Body & UI.
   - **UI Components**: Interactive Primary Button, Secondary Button, Circular navigation buttons (`←`, `→`, `▶`), and pagination indicator dots.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ or v20+)
- npm

### Installation & Running

1. **Development Server**:
   ```bash
   npm start
   ```
   Navigate to `http://localhost:4200/` in your browser.

2. **Production Build**:
   ```bash
   npm run build
   ```

3. **Instant Preview Server**:
   ```bash
   npm run preview
   ```
   Runs the standalone server at `http://127.0.0.1:4200/`.

---

## 🎨 Color Tokens & Assets

| Color Name | Hex Code | Purpose |
|------------|----------|---------|
| Grass Green | `#6BAF5D` | Primary accent, CTA buttons, badges |
| Oak Brown | `#B57A4E` | Secondary warm tone, terrain accents |
| Sand Cream | `#F5E6D3` | Warm neutral highlight |
| Sky Blue | `#A7D8FF` | Atmospheric sky accents |
| Snow Light | `#F9FAFB` | Card surfaces and whitespace |
