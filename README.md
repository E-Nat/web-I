# E-Nat — Senior Developer Portfolio (Angular 22 + Three.js)

A premium, minimalist, creative, and futuristic personal developer portfolio built with modern **Angular 22 (Standalone Components + Signals)**, **Three.js WebGL 3D**, and an elegant **Dark/Light Glassmorphism Design System**.

---

## 🌟 Highlights & Architecture

### 1. Interactive 3D Developer Core (Syntra Concept)
- **Isometric 3D Layered Core**: Five extruded floating layers with rounded edges and circuit wireframe detailing.
- **Five Disciplines**:
  1. `Frontend Development` (`#6BAF5D` Primary Green)
  2. `Mobile Development` (`#A7D8FF` Light Blue)
  3. `Backend Development` (`#F5E6D3` Cream)
  4. `DevOps & Infrastructure` (`#B57A4E` Secondary Brown)
  5. `Tools & Engineering` (`#F9FAFB` Off White / Platinum)
- **Exploded-View Interaction**: Expands and separates layers along the Y axis on hover/click or via the HUD button.
- **Orbital Rings & Satellites**: Dual revolving orbital rings with planetary nodes.
- **Dynamic Particles & Floor Grid**: Upward floating particles and an animated isometric floor grid.
- **Mouse Parallax**: Smooth lerp interpolation tracking cursor coordinates and interactive spotlighting.

### 2. Design Identity & Color Tokens
- Minimalist + Creative + Futuristic visual identity.
- **Official Palette**:
  - Primary Green: `#6BAF5D`
  - Secondary Brown: `#B57A4E`
  - Cream: `#F5E6D3`
  - Light Blue: `#A7D8FF`
  - Off White: `#F9FAFB`
- **Dynamic Themes**:
  - **Dark Mode**: `#101110` background, `#FFFFFF` text, `#1A1C19` surface, `#6BAF5D` primary accent.
  - **Light Mode**: `#F9FAFB` background, `#171717` text, `#FFFFFF` surface, `#6BAF5D` primary accent.
  - Stored in `localStorage` with automated system color-scheme detection.

### 3. Floating Glass Navigation (Single Navbar)
- Glassmorphism navigation bar with `backdrop-filter: blur(20px)` and active section indicator.
- Interactive Theme Toggle (Dark / Light with sun/moon SVG glyphs).
- Nostalgic Sound FX Toggle (synthesized via Web Audio API).
- Smooth scrolling to `#home`, `#about`, `#projects`, `#tech-stack`, `#experience`, `#journal`, `#contact`.
- Responsive mobile drawer menu.

### 4. Interactive Sections
- **Hero**: Introduction, "Building Digital Experiences." headline, action CTAs, and 3D Developer Core.
- **About**: Editorial layout, developer philosophy, core principles (*Performance First, Resilient Architecture, Accessible Motion*), and metric highlights.
- **Projects**: Category filter tabs (`All`, `Web Applications`, `Creative 3D`, `Architecture`, `Cloud Systems`), large project preview images, metrics, tech tags, GitHub links, Live Demo links, and an inspection modal.
- **Tech Stack**: Interactive showcase across Frontend, Mobile, Backend, DevOps, and Tools with proficiency levels and highlight badges (no boring progress bars!).
- **Experience & Education**: Professional trajectory timeline with deliverables alongside academic background.
- **Journal**: Technical articles on Angular 3D architecture, Signals state management, and design tokens.
- **Contact**: Interactive glassmorphism transmission form with validation and quick coordinates.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ or v20+)
- npm

### Running the Application

```powershell
# 1. Start development server with live reload:
npm start

# 2. Or start instant preview:
npm run preview
```
Visit **`http://localhost:4200/`** (or `http://localhost:4300/` for preview).

### Building for Production
```powershell
npm run build
```
The optimized bundle is output to `dist/blockfolio-app/browser/`.
