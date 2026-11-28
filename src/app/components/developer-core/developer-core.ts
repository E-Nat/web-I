import {
  Component,
  ElementRef,
  ViewChild,
  OnInit,
  AfterViewInit,
  OnDestroy,
  HostListener,
  signal,
  inject,
  NgZone,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';

export interface CreeperTrait {
  id: number;
  name: string;
  category: string;
  color: string;
  description: string;
  lore: string[];
}

interface OrbitingBlock {
  group: THREE.Group;
  mesh: THREE.Mesh;
  angle: number;
  speed: number;
  radius: number;
  yBase: number;
  inclination: number;
  rotSpeed: { x: number; y: number; z: number };
}

@Component({
  selector: 'app-developer-core',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './developer-core.html',
  styleUrl: './developer-core.scss'
})
export class DeveloperCoreComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('canvasContainer', { static: true })
  private containerRef!: ElementRef<HTMLDivElement>;

  private ngZone = inject(NgZone);
  private platformId = inject(PLATFORM_ID);

  // Creeper state signals
  public isPrimed = signal<boolean>(false);
  public activeTraitIndex = signal<number>(0);
  public isLoaded = signal<boolean>(false);
  public creeperMood = signal<'curious' | 'primed' | 'playful'>('curious');

  // Creeper traits
  public readonly traits: CreeperTrait[] = [
    {
      id: 1,
      name: 'Voxel Camouflage Skin',
      category: 'Iconic Pixel Shading',
      color: '#65B82E',
      description:
        'The legendary mottled 8x8 pixel camouflage pattern consisting of dynamic olive, forest green, and lime voxels designed to blend into lush Minecraft biomes.',
      lore: ['8x8 Pixel Grid', 'Dynamic Green Noise', 'Lush Forest Blend', 'Tactile Plush Aesthetic']
    },
    {
      id: 2,
      name: 'The Iconic Frown & Gaze',
      category: 'Visual Brand Emblem',
      color: '#8FE34B',
      description:
        'The instantly recognizable black stepped pixel face featuring symmetrical 2x2 eyes and a downturned frown that has defined gaming iconography worldwide.',
      lore: ['Stepped Pixel Geometry', 'High-Contrast Black Voxels', 'Universal Symbolism', 'Cursor Eye-Tracking']
    },
    {
      id: 3,
      name: 'Quad-Pneumatic Locomotion',
      category: 'Voxel Anatomy',
      color: '#183D19',
      description:
        'Four independent corner legs operating in synchronized alternating pairs, providing silent, silent stealth movement across any terrain or block surface.',
      lore: ['Alternating Gait Physics', 'Independent Joint Pivots', 'Stealth Approach', 'Low Center of Gravity']
    },
    {
      id: 4,
      name: 'Volatile Kinetic Potential',
      category: 'Interactive Dynamic',
      color: '#C5F5A1',
      description:
        'The famous kinetic swell: upon proximity or interaction, the Creeper expands, flashes radiant white, and releases emerald and lime energy particles.',
      lore: ['Scale Expansion Physics', 'Luminescent Flash', 'Sparkle Particle Emission', 'Interactive Sound Trigger']
    }
  ];

  // Three.js instances
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private animationFrameId: number | null = null;

  // Creeper 3D Hierarchy
  private creeperRoot = new THREE.Group();
  private creeperHead!: THREE.Mesh;
  private creeperBody!: THREE.Mesh;
  private legs: THREE.Mesh[] = [];
  private orbitingBlocks: OrbitingBlock[] = [];
  private particleSystem!: THREE.Points;
  private creeperSpotlight!: THREE.PointLight;
  private ambientLight!: THREE.AmbientLight;
  private dirLight!: THREE.DirectionalLight;
  private floorGrid!: THREE.GridHelper;

  // Animation physics values
  private walkClock = 0;
  private swellFactor = 1.0;
  private targetSwell = 1.0;
  private entranceProgress = 0.0;
  private hopY = 0.0;
  private hopVelocity = 0.0;
  private mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  private isPointerOver = false;

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        this.initThree();
        this.animate();
      });
      this.isLoaded.set(true);
    }
  }

  ngOnDestroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.renderer) {
      this.renderer.dispose();
      const dom = this.renderer.domElement;
      if (dom && dom.parentNode) {
        dom.parentNode.removeChild(dom);
      }
    }
  }

  private initThree(): void {
    const container = this.containerRef.nativeElement;
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 400;

    this.scene = new THREE.Scene();

    // Responsive isometric perspective camera
    const aspect = width / height;
    this.camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);
    this.adjustCameraForAspect(aspect);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // Dynamic Lighting
    this.ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0x8fe34b, 1.5);
    this.dirLight.position.set(6, 10, 6);
    this.dirLight.castShadow = true;
    this.scene.add(this.dirLight);

    const fillLight = new THREE.DirectionalLight(0x65b82e, 1.0);
    fillLight.position.set(-6, 4, -6);
    this.scene.add(fillLight);

    this.creeperSpotlight = new THREE.PointLight(0x8fe34b, 2.8, 12);
    this.creeperSpotlight.position.set(0, 3, 2);
    this.scene.add(this.creeperSpotlight);

    // Build Character & Scene
    this.buildProceduralCreeper();
    this.buildDiverseOrbitingBlocks();
    this.buildVolumetricParticles();
    this.buildFloorGrid();

    // Start with entrance offset
    this.creeperRoot.position.y = -2;
    this.creeperRoot.scale.set(0.1, 0.1, 0.1);
    this.scene.add(this.creeperRoot);

    // Desktop pointer events
    container.addEventListener('mousemove', this.onMouseMove.bind(this));
    container.addEventListener('mouseenter', () => (this.isPointerOver = true));
    container.addEventListener('mouseleave', this.onMouseLeave.bind(this));
    container.addEventListener('click', this.triggerCreeperSwell.bind(this));

    // Touch events for mobile/tablet
    container.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: true });
    container.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: true });
    container.addEventListener('touchend', this.onTouchEnd.bind(this), { passive: true });
  }

  /**
   * Adapts camera FOV and distance based on aspect ratio
   * Guarantees the Creeper and surrounding cubes NEVER crop on 320px, 375px, 768px, or any screen.
   */
  private adjustCameraForAspect(aspect: number): void {
    const baseFov = 38;
    if (aspect < 1.15) {
      // Narrow portrait screen: widen FOV proportionally
      const scale = 1.15 / aspect;
      this.camera.fov = Math.min(baseFov * scale, 58);
      this.camera.position.set(6 * Math.min(scale, 1.3), 4.6 * Math.min(scale, 1.25), 7.5 * Math.min(scale, 1.3));
    } else {
      this.camera.fov = baseFov;
      this.camera.position.set(6, 4.5, 7.5);
    }
    this.camera.lookAt(0, 0.45, 0);
    this.camera.updateProjectionMatrix();
  }

  /**
   * Procedurally generates Creeper textures using an offscreen canvas
   */
  private createCreeperCanvasTexture(isFace: boolean = false): THREE.CanvasTexture {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    const pixelSize = size / 8;
    const palette = ['#65B82E', '#529924', '#74CC37', '#437D1D', '#84DE45', '#5CA829'];

    // Fill 8x8 mottled camouflage noise
    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        ctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
        ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
      }
    }

    // Paint Iconic Black Creeper Face
    if (isFace) {
      ctx.fillStyle = '#101510';

      // Eyes: (1,2) and (5,2) (2x2 each)
      ctx.fillRect(1 * pixelSize, 2 * pixelSize, 2 * pixelSize, 2 * pixelSize);
      ctx.fillRect(5 * pixelSize, 2 * pixelSize, 2 * pixelSize, 2 * pixelSize);

      // Nose: (3,3) (2x2)
      ctx.fillRect(3 * pixelSize, 3 * pixelSize, 2 * pixelSize, 2 * pixelSize);

      // Mouth center: (3,4) to (4,6)
      ctx.fillRect(3 * pixelSize, 5 * pixelSize, 2 * pixelSize, 2 * pixelSize);

      // Mouth outer drop: (2,4) to (2,6) & (5,4) to (5,6)
      ctx.fillRect(2 * pixelSize, 4 * pixelSize, 1 * pixelSize, 3 * pixelSize);
      ctx.fillRect(5 * pixelSize, 4 * pixelSize, 1 * pixelSize, 3 * pixelSize);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    return texture;
  }

  private buildProceduralCreeper(): void {
    const bodyTex = this.createCreeperCanvasTexture(false);
    const faceTex = this.createCreeperCanvasTexture(true);

    const bodyMat = new THREE.MeshStandardMaterial({
      map: bodyTex,
      roughness: 0.35,
      metalness: 0.1
    });

    // Head Material with Face on front (+Z face)
    const headMaterials = [
      bodyMat, // +X right
      bodyMat, // -X left
      bodyMat, // +Y top
      bodyMat, // -Y bottom
      new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.35, metalness: 0.1 }), // +Z front
      bodyMat // -Z back
    ];

    // 1. Head (1.4 x 1.4 x 1.4)
    const headGeo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
    this.creeperHead = new THREE.Mesh(headGeo, headMaterials);
    this.creeperHead.position.set(0, 1.85, 0);
    this.creeperHead.castShadow = true;
    this.creeperRoot.add(this.creeperHead);

    // 2. Body (1.2 x 1.8 x 0.7)
    const bodyGeo = new THREE.BoxGeometry(1.2, 1.8, 0.7);
    this.creeperBody = new THREE.Mesh(bodyGeo, bodyMat);
    this.creeperBody.position.set(0, 0.65, 0);
    this.creeperBody.castShadow = true;
    this.creeperRoot.add(this.creeperBody);

    // 3. Four Legs (0.55 x 0.9 x 0.55 each)
    const legGeo = new THREE.BoxGeometry(0.55, 0.9, 0.55);
    const legOffsets = [
      [-0.4, -0.4, 0.35], // Front-Left
      [0.4, -0.4, 0.35], // Front-Right
      [-0.4, -0.4, -0.35], // Back-Left
      [0.4, -0.4, -0.35] // Back-Right
    ];

    this.legs = [];
    legOffsets.forEach(([ox, oy, oz]) => {
      const legMesh = new THREE.Mesh(legGeo, bodyMat);
      legMesh.position.set(ox, oy, oz);
      legMesh.castShadow = true;
      this.creeperRoot.add(legMesh);
      this.legs.push(legMesh);
    });

    // Add subtle pixel bevel outline
    const outlineMat = new THREE.LineBasicMaterial({
      color: 0x101510,
      transparent: true,
      opacity: 0.35
    });
    const headEdges = new THREE.LineSegments(new THREE.EdgesGeometry(headGeo), outlineMat);
    this.creeperHead.add(headEdges);
  }

  /**
   * 6 Distinct Orbiting Minecraft Cubes with inclined 3D paths
   */
  private buildDiverseOrbitingBlocks(): void {
    const blockDefs = [
      { name: 'TNT', color: 0xd93829, radius: 2.6, inclination: 0.3, speed: 0.012, size: 0.55 },
      { name: 'Emerald', color: 0x65b82e, radius: 3.1, inclination: -0.4, speed: -0.009, size: 0.48 },
      { name: 'Diamond', color: 0x55ffff, radius: 2.3, inclination: 0.2, speed: 0.015, size: 0.45 },
      { name: 'Redstone', color: 0xff2200, radius: 3.4, inclination: -0.25, speed: -0.011, size: 0.5 },
      { name: 'Gold', color: 0xfce803, radius: 2.8, inclination: 0.45, speed: 0.013, size: 0.48 },
      { name: 'Grass', color: 0x7ec850, radius: 3.0, inclination: -0.35, speed: 0.01, size: 0.52 }
    ];

    this.orbitingBlocks = [];

    blockDefs.forEach((def, idx) => {
      const group = new THREE.Group();
      const geo = new THREE.BoxGeometry(def.size, def.size, def.size);
      const mat = new THREE.MeshStandardMaterial({
        color: def.color,
        roughness: 0.25,
        metalness: 0.25
      });
      const mesh = new THREE.Mesh(geo, mat);

      // Pixel wireframe
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0x101510, opacity: 0.45, transparent: true })
      );
      mesh.add(wire);
      mesh.castShadow = true;

      // Initial angle spaced evenly
      const angle = (idx / blockDefs.length) * Math.PI * 2;
      const yBase = 0.5 + Math.sin(idx * 1.5) * 0.7;

      group.add(mesh);
      this.scene.add(group);

      this.orbitingBlocks.push({
        group,
        mesh,
        angle,
        speed: def.speed,
        radius: def.radius,
        yBase,
        inclination: def.inclination,
        rotSpeed: {
          x: 0.012 + (idx % 3) * 0.006,
          y: 0.018 + (idx % 2) * 0.005,
          z: 0.008 + (idx % 4) * 0.004
        }
      });
    });
  }

  /**
   * Volumetric continuously rising emerald and lime particles
   */
  private buildVolumetricParticles(): void {
    const count = 180;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cGreen = new THREE.Color(0x65b82e);
    const cLime = new THREE.Color(0x8fe34b);
    const cWhite = new THREE.Color(0xf5f8f1);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6 + 1.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8.5;

      const pick = Math.random();
      const col = pick > 0.6 ? cLime : pick > 0.2 ? cGreen : cWhite;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    this.particleSystem = new THREE.Points(geo, mat);
    this.scene.add(this.particleSystem);
  }

  private buildFloorGrid(): void {
    this.floorGrid = new THREE.GridHelper(14, 18, 0x65b82e, 0x183d19);
    this.floorGrid.position.y = -0.9;
    this.scene.add(this.floorGrid);
  }

  public triggerCreeperSwell(): void {
    // Playful jump hop + swell expansion
    this.targetSwell = 1.35;
    this.hopVelocity = 0.2;
    this.isPrimed.set(true);
    this.creeperMood.set('primed');

    setTimeout(() => {
      this.targetSwell = 1.0;
      this.isPrimed.set(false);
      this.creeperMood.set('playful');
    }, 1200);
  }

  public selectTrait(index: number): void {
    this.activeTraitIndex.set(index);
  }

  // Pointer & Touch Handlers
  private onMouseMove(event: MouseEvent): void {
    const rect = this.containerRef.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.mouse.targetX = x;
    this.mouse.targetY = y;
  }

  private onMouseLeave(): void {
    this.mouse.targetX = 0;
    this.mouse.targetY = 0;
    this.isPointerOver = false;
  }

  private onTouchStart(event: TouchEvent): void {
    if (event.touches.length > 0) {
      this.isPointerOver = true;
      const touch = event.touches[0];
      const rect = this.containerRef.nativeElement.getBoundingClientRect();
      this.mouse.targetX = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.targetY = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
    }
  }

  private onTouchMove(event: TouchEvent): void {
    if (event.touches.length > 0) {
      const touch = event.touches[0];
      const rect = this.containerRef.nativeElement.getBoundingClientRect();
      this.mouse.targetX = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.targetY = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
    }
  }

  private onTouchEnd(): void {
    this.mouse.targetX = 0;
    this.mouse.targetY = 0;
    this.isPointerOver = false;
  }

  @HostListener('window:resize')
  public onResize(): void {
    if (!this.containerRef || !this.renderer || !this.camera) return;
    const container = this.containerRef.nativeElement;
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 400;

    const aspect = width / height;
    this.camera.aspect = aspect;
    this.adjustCameraForAspect(aspect);
    this.renderer.setSize(width, height);
  }

  private animate(): void {
    const loop = () => {
      this.animationFrameId = requestAnimationFrame(loop);
      this.walkClock += 0.04;

      // Entrance animation on load (spring scale-in from bottom)
      if (this.entranceProgress < 1.0) {
        this.entranceProgress += 0.035;
        const p = Math.min(this.entranceProgress, 1.0);
        const spring = Math.sin(p * Math.PI * 0.5);
        this.creeperRoot.position.y = -2 + 2 * spring;
        const scaleVal = 0.1 + 0.9 * spring;
        this.creeperRoot.scale.set(scaleVal, scaleVal, scaleVal);
      }

      // Smooth mouse / touch tracking
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

      // 1. Creeper Head Cursor Look-At Tracking + Idle Gaze Tilt
      if (this.creeperHead) {
        const idleGaze = Math.sin(this.walkClock * 0.7) * 0.06;
        this.creeperHead.rotation.y = this.mouse.x * 0.75 + idleGaze;
        this.creeperHead.rotation.x = -this.mouse.y * 0.45;
        this.creeperHead.rotation.z = -this.mouse.x * 0.12;
      }

      // 2. Synchronized 4-Leg Gait Physics
      if (this.legs.length === 4) {
        const legAngle = Math.sin(this.walkClock) * 0.3;
        this.legs[0].rotation.x = legAngle; // Front-Left
        this.legs[1].rotation.x = -legAngle; // Front-Right
        this.legs[2].rotation.x = -legAngle; // Back-Left
        this.legs[3].rotation.x = legAngle; // Back-Right
      }

      // 3. Playful Hop & Swell Physics
      if (this.hopVelocity !== 0 || this.hopY > 0) {
        this.hopY += this.hopVelocity;
        this.hopVelocity -= 0.015; // Gravity
        if (this.hopY <= 0) {
          this.hopY = 0;
          this.hopVelocity = 0;
        }
      }

      this.swellFactor += (this.targetSwell - this.swellFactor) * 0.12;
      const breath = Math.sin(this.walkClock * 0.8) * 0.025;
      const baseScale = (1 + breath) * this.swellFactor;
      if (this.entranceProgress >= 1.0) {
        this.creeperRoot.scale.set(baseScale, baseScale, baseScale);
        const floatBob = Math.sin(this.walkClock * 0.9) * 0.06;
        this.creeperRoot.position.y = floatBob + this.hopY;
      }

      // Natural body sway
      this.creeperRoot.rotation.z = Math.sin(this.walkClock * 0.5) * 0.02;

      // 4. Orbiting Minecraft Voxel Blocks
      const pointerDist = Math.hypot(this.mouse.x, this.mouse.y);
      this.orbitingBlocks.forEach(b => {
        // Accelerate slightly when pointer is active
        const activeMultiplier = this.isPointerOver ? 1.4 : 1.0;
        b.angle += b.speed * activeMultiplier;

        // Position on inclined 3D orbit
        const xRaw = Math.cos(b.angle) * b.radius;
        const zRaw = Math.sin(b.angle) * b.radius;

        // Apply inclination tilt
        b.mesh.position.x = xRaw;
        b.mesh.position.y = b.yBase + Math.sin(this.walkClock + b.angle) * 0.25 + zRaw * Math.sin(b.inclination);
        b.mesh.position.z = zRaw * Math.cos(b.inclination);

        // Continuous multi-axis rotation
        b.mesh.rotation.x += b.rotSpeed.x;
        b.mesh.rotation.y += b.rotSpeed.y;
        b.mesh.rotation.z += b.rotSpeed.z;
      });

      // 5. Volumetric Rising Particle Stream
      if (this.particleSystem) {
        this.particleSystem.rotation.y += 0.0012;
        const pos = this.particleSystem.geometry.attributes['position'].array as Float32Array;
        for (let i = 1; i < pos.length; i += 3) {
          pos[i] += 0.009; // Float upward
          // Gentle horizontal sine drift
          pos[i - 1] += Math.sin(this.walkClock * 0.5 + pos[i]) * 0.002;
          if (pos[i] > 4.6) {
            pos[i] = -1.2;
          }
        }
        this.particleSystem.geometry.attributes['position'].needsUpdate = true;
      }

      // 6. Dynamic Moving Spotlight following pointer
      this.creeperSpotlight.position.x = this.mouse.x * 3.5;
      this.creeperSpotlight.position.z = 2 + this.mouse.y * 2.5;

      // 7. Floor Grid subtle pulse
      if (this.floorGrid) {
        this.floorGrid.rotation.y += 0.0003;
      }

      this.renderer.render(this.scene, this.camera);
    };

    loop();
  }
}
