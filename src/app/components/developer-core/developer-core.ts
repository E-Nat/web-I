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

  // Creeper merchandise & design traits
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
  private floatingBlocks: THREE.Group[] = [];
  private particleSystem!: THREE.Points;
  private creeperSpotlight!: THREE.PointLight;
  private floorGrid!: THREE.GridHelper;

  // Animation values
  private walkClock = 0;
  private swellFactor = 1.0;
  private targetSwell = 1.0;
  private flashIntensity = 0.0;
  private mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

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
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    this.scene = new THREE.Scene();

    // Isometric perspective camera
    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(6, 4.5, 7.5);
    this.camera.lookAt(0, 0.4, 0);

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

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x8fe34b, 1.4);
    dirLight.position.set(6, 10, 6);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x65b82e, 1.0);
    fillLight.position.set(-6, 4, -6);
    this.scene.add(fillLight);

    this.creeperSpotlight = new THREE.PointLight(0x8fe34b, 2.5, 10);
    this.creeperSpotlight.position.set(0, 3, 2);
    this.scene.add(this.creeperSpotlight);

    // Build Character & Scene
    this.buildProceduralCreeper();
    this.buildFloatingMinecraftBlocks();
    this.buildEmeraldParticles();
    this.buildFloorGrid();

    this.scene.add(this.creeperRoot);

    // Mouse & Touch listeners
    container.addEventListener('mousemove', this.onMouseMove.bind(this));
    container.addEventListener('mouseleave', this.onMouseLeave.bind(this));
    container.addEventListener('click', this.triggerCreeperSwell.bind(this));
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

  private buildFloatingMinecraftBlocks(): void {
    const blockTypes = [
      { name: 'TNT', color: 0xd93829 },
      { name: 'Emerald', color: 0x65b82e },
      { name: 'Diamond', color: 0xa7d8ff },
      { name: 'Grass', color: 0x8fe34b }
    ];

    blockTypes.forEach((block, idx) => {
      const blockGroup = new THREE.Group();
      const geo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
      const mat = new THREE.MeshStandardMaterial({
        color: block.color,
        roughness: 0.2,
        metalness: 0.2
      });
      const mesh = new THREE.Mesh(geo, mat);

      // Pixel wireframe
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({ color: 0x101510, opacity: 0.5, transparent: true })
      );
      mesh.add(wire);

      const angle = (idx / blockTypes.length) * Math.PI * 2;
      const radius = 2.4;
      mesh.position.set(Math.cos(angle) * radius, 0.6 + Math.sin(idx) * 0.8, Math.sin(angle) * radius);

      blockGroup.add(mesh);
      blockGroup.userData = { angle, speed: 0.008 + idx * 0.003, radius, yBase: mesh.position.y };
      this.floatingBlocks.push(blockGroup);
      this.scene.add(blockGroup);
    });
  }

  private buildEmeraldParticles(): void {
    const count = 160;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cGreen = new THREE.Color(0x65b82e);
    const cLime = new THREE.Color(0x8fe34b);
    const cWhite = new THREE.Color(0xf5f8f1);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6 + 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const pick = Math.random();
      const col = pick > 0.6 ? cLime : pick > 0.2 ? cGreen : cWhite;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    this.particleSystem = new THREE.Points(geo, mat);
    this.scene.add(this.particleSystem);
  }

  private buildFloorGrid(): void {
    this.floorGrid = new THREE.GridHelper(12, 16, 0x65b82e, 0x183d19);
    this.floorGrid.position.y = -0.9;
    this.scene.add(this.floorGrid);
  }

  public triggerCreeperSwell(): void {
    this.targetSwell = 1.35;
    this.flashIntensity = 0.8;
    this.isPrimed.set(true);
    this.creeperMood.set('primed');

    setTimeout(() => {
      this.targetSwell = 1.0;
      this.flashIntensity = 0.0;
      this.isPrimed.set(false);
      this.creeperMood.set('playful');
    }, 1200);
  }

  public selectTrait(index: number): void {
    this.activeTraitIndex.set(index);
  }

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
  }

  @HostListener('window:resize')
  public onResize(): void {
    if (!this.containerRef || !this.renderer || !this.camera) return;
    const container = this.containerRef.nativeElement;
    const width = container.clientWidth;
    const height = container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private animate(): void {
    const loop = () => {
      this.animationFrameId = requestAnimationFrame(loop);
      this.walkClock += 0.04;

      // Smooth mouse follow
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

      // Creeper Head cursor tracking (look-at)
      if (this.creeperHead) {
        this.creeperHead.rotation.y = this.mouse.x * 0.7;
        this.creeperHead.rotation.x = -this.mouse.y * 0.4;
      }

      // Synchronized 4-leg walking gait
      if (this.legs.length === 4) {
        const legAngle = Math.sin(this.walkClock) * 0.28;
        this.legs[0].rotation.x = legAngle; // Front-Left
        this.legs[1].rotation.x = -legAngle; // Front-Right
        this.legs[2].rotation.x = -legAngle; // Back-Left
        this.legs[3].rotation.x = legAngle; // Back-Right
      }

      // Idle breathing & swell expansion physics
      this.swellFactor += (this.targetSwell - this.swellFactor) * 0.1;
      const breath = Math.sin(this.walkClock * 0.6) * 0.02;
      this.creeperRoot.scale.set(
        (1 + breath) * this.swellFactor,
        (1 + breath) * this.swellFactor,
        (1 + breath) * this.swellFactor
      );
      this.creeperRoot.position.y = Math.sin(this.walkClock * 0.8) * 0.04;

      // Orbiting Minecraft blocks
      this.floatingBlocks.forEach(bg => {
        const data = bg.userData as { angle: number; speed: number; radius: number; yBase: number };
        data['angle'] += data['speed'];
        const mesh = bg.children[0];
        mesh.position.x = Math.cos(data['angle']) * data['radius'];
        mesh.position.z = Math.sin(data['angle']) * data['radius'];
        mesh.position.y = data['yBase'] + Math.sin(this.walkClock + data['angle']) * 0.2;
        mesh.rotation.x += 0.015;
        mesh.rotation.y += 0.02;
      });

      // Particle float
      if (this.particleSystem) {
        this.particleSystem.rotation.y += 0.001;
        const pos = this.particleSystem.geometry.attributes['position'].array as Float32Array;
        for (let i = 1; i < pos.length; i += 3) {
          pos[i] += 0.008;
          if (pos[i] > 4.5) pos[i] = -1.5;
        }
        this.particleSystem.geometry.attributes['position'].needsUpdate = true;
      }

      this.creeperSpotlight.position.x = this.mouse.x * 3;
      this.creeperSpotlight.position.z = 2 + this.mouse.y * 2;

      this.renderer.render(this.scene, this.camera);
    };

    loop();
  }
}
