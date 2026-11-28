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

export interface VisionaryLayer {
  id: number;
  name: string;
  category: string;
  color: string;
  description: string;
  technologies: string[];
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

  // Active state signals
  public isExploded = signal<boolean>(false);
  public activeLayerIndex = signal<number>(0);
  public isLoaded = signal<boolean>(false);

  // Five Nexora Visionary architectural layers
  public readonly layers: VisionaryLayer[] = [
    {
      id: 1,
      name: 'Spatial & 3D WebGL',
      category: 'Real-Time Environments',
      color: '#6BAF5D',
      description:
        'Procedural geometry synthesis, custom GLSL compute shaders, PBR physical materials, and volumetric lighting.',
      technologies: ['Three.js', 'WebGL 2.0', 'GLSL Shaders', 'WebGPU', 'Spatial Meshes']
    },
    {
      id: 2,
      name: 'Kinetic Interaction & Motion',
      category: 'Sensory Micro-interactions',
      color: '#A7D8FF',
      description:
        'Spring physics, magnetic gesture dynamics, spatialized Web Audio feedback, and tactile micro-interactions.',
      technologies: ['Angular 22', 'Kinetic Motion', 'Web Audio API', 'Fluid Typography', 'Touch Ergonomics']
    },
    {
      id: 3,
      name: 'Distributed Reactive Architecture',
      category: 'Real-Time Telemetry',
      color: '#F5E6D3',
      description:
        'Fine-grained reactive signals, streaming WebSocket telemetry pipelines, and resilient distributed microservices.',
      technologies: ['Signals Engine', 'RxJS Streams', 'Node.js', 'Redis Pub/Sub', 'PostgreSQL']
    },
    {
      id: 4,
      name: 'Cloud & Global Edge Delivery',
      category: 'Distributed Infrastructure',
      color: '#B57A4E',
      description:
        'Multi-region edge compute, automated verification pipelines, container orchestration, and zero-downtime routing.',
      technologies: ['Cloudflare Workers', 'Docker', 'Kubernetes', 'AWS Global Architecture', 'CI/CD Pipelines']
    },
    {
      id: 5,
      name: 'Computational Design Systems',
      category: 'Design Governance',
      color: '#F9FAFB',
      description:
        'Semantic design token governance, dual-contrast modal styling, typography hierarchy, and accessible component suites.',
      technologies: ['Token Engines', 'Figma Variables', 'SCSS Architecture', 'A11y Standards', 'Design Systems']
    }
  ];

  // Three.js instances
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private animationFrameId: number | null = null;

  private layersGroup = new THREE.Group();
  private layerMeshes: THREE.Mesh[] = [];
  private orbitalRings: THREE.Group[] = [];
  private particlesMesh!: THREE.Points;
  private floorGrid!: THREE.GridHelper;
  private centralCoreLight!: THREE.PointLight;
  private mouseSpotlight!: THREE.PointLight;

  private raycaster = new THREE.Raycaster();
  private mouseVector = new THREE.Vector2();

  // Mouse parallax interpolation
  private mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
  private layerTargetY: number[] = [1.6, 0.8, 0, -0.8, -1.6];
  private layerCurrentY: number[] = [1.6, 0.8, 0, -0.8, -1.6];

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

    // 1. Scene setup
    this.scene = new THREE.Scene();

    // 2. Camera setup - isometric perspective angle
    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    this.camera.position.set(11, 9, 11);
    this.camera.lookAt(0, 0, 0);

    // 3. Renderer setup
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

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight.position.set(8, 14, 8);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    const greenFillLight = new THREE.DirectionalLight(0x6baf5d, 1.3);
    greenFillLight.position.set(-8, 6, -8);
    this.scene.add(greenFillLight);

    this.centralCoreLight = new THREE.PointLight(0x6baf5d, 2.8, 8);
    this.centralCoreLight.position.set(0, 0, 0);
    this.scene.add(this.centralCoreLight);

    this.mouseSpotlight = new THREE.PointLight(0xa7d8ff, 1.6, 12);
    this.mouseSpotlight.position.set(0, 4, 0);
    this.scene.add(this.mouseSpotlight);

    // 5. Build Layered Isometric Core
    this.buildLayers();

    // 6. Build Central Energy Column
    this.buildEnergyCore();

    // 7. Build Orbital Rings
    this.buildOrbitalRings();

    // 8. Build Floating Particles
    this.buildParticles();

    // 9. Build Animated Floor Grid
    this.buildFloorGrid();

    this.scene.add(this.layersGroup);

    // Listen to container interaction
    container.addEventListener('mousemove', this.onMouseMove.bind(this));
    container.addEventListener('mouseleave', this.onMouseLeave.bind(this));
    container.addEventListener('click', this.onCanvasClick.bind(this));
  }

  private buildLayers(): void {
    const layerColors = [0x6baf5d, 0xa7d8ff, 0xf5e6d3, 0xb57a4e, 0xf9fafb];

    const shape = new THREE.Shape();
    const size = 2.4;
    const radius = 0.45;
    const half = size / 2;

    shape.moveTo(-half + radius, -half);
    shape.lineTo(half - radius, -half);
    shape.quadraticCurveTo(half, -half, half, -half + radius);
    shape.lineTo(half, half - radius);
    shape.quadraticCurveTo(half, half, half - radius, half);
    shape.lineTo(-half + radius, half);
    shape.quadraticCurveTo(-half, half, -half, half - radius);
    shape.lineTo(-half, -half + radius);
    shape.quadraticCurveTo(-half, -half, -half + radius, -half);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08
    };

    for (let i = 0; i < 5; i++) {
      const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geometry.center();

      const material = new THREE.MeshPhysicalMaterial({
        color: layerColors[i],
        metalness: 0.2,
        roughness: 0.25,
        transmission: 0.2,
        transparent: true,
        opacity: 0.92,
        reflectivity: 0.8,
        clearcoat: 0.6,
        clearcoatRoughness: 0.15
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.y = this.layerCurrentY[i];
      mesh.userData = { layerIndex: i };

      // Circuit wireframe outline
      const wireGeo = new THREE.EdgesGeometry(geometry, 25);
      const wireMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45
      });
      const wireframe = new THREE.LineSegments(wireGeo, wireMat);
      mesh.add(wireframe);

      // Corner technical nodes
      const nodeGeo = new THREE.BoxGeometry(0.12, 0.12, 0.12);
      const nodeMat = new THREE.MeshBasicMaterial({ color: 0x6baf5d });
      const offsets = [
        [-1.1, 1.1],
        [1.1, 1.1],
        [1.1, -1.1],
        [-1.1, -1.1]
      ];
      offsets.forEach(([ox, oz]) => {
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.set(ox, oz, 0.16);
        mesh.add(node);
      });

      this.layerMeshes.push(mesh);
      this.layersGroup.add(mesh);
    }
  }

  private buildEnergyCore(): void {
    const coreGeo = new THREE.CylinderGeometry(0.25, 0.25, 4.2, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x6baf5d,
      transparent: true,
      opacity: 0.55,
      wireframe: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    this.layersGroup.add(coreMesh);
  }

  private buildOrbitalRings(): void {
    const ringRadii = [3.2, 3.8];
    const ringColors = [0x6baf5d, 0xa7d8ff];

    ringRadii.forEach((radius, idx) => {
      const ringGroup = new THREE.Group();
      const ringGeo = new THREE.TorusGeometry(radius, 0.02, 8, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: ringColors[idx],
        transparent: true,
        opacity: 0.65
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2 + (idx === 0 ? 0.35 : -0.4);
      ringGroup.add(ringMesh);

      const satelliteGeo = new THREE.SphereGeometry(0.1, 12, 12);
      const satelliteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const satellite = new THREE.Mesh(satelliteGeo, satelliteMat);
      satellite.position.x = radius;
      ringMesh.add(satellite);

      this.orbitalRings.push(ringGroup);
      this.scene.add(ringGroup);
    });
  }

  private buildParticles(): void {
    const particleCount = 140;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0x6baf5d);
    const c2 = new THREE.Color(0xa7d8ff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const mixed = Math.random() > 0.5 ? c1 : c2;
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.75
    });

    this.particlesMesh = new THREE.Points(geometry, material);
    this.scene.add(this.particlesMesh);
  }

  private buildFloorGrid(): void {
    this.floorGrid = new THREE.GridHelper(14, 20, 0x6baf5d, 0x334433);
    this.floorGrid.position.y = -3.8;
    this.scene.add(this.floorGrid);
  }

  public toggleExploded(): void {
    const next = !this.isExploded();
    this.isExploded.set(next);
    this.updateLayerTargets();
  }

  public selectLayer(index: number): void {
    this.activeLayerIndex.set(index);
    this.highlightLayer(index);
  }

  private updateLayerTargets(): void {
    if (this.isExploded()) {
      this.layerTargetY = [2.8, 1.4, 0, -1.4, -2.8];
    } else {
      this.layerTargetY = [1.5, 0.75, 0, -0.75, -1.5];
    }
  }

  private highlightLayer(index: number): void {
    this.layerMeshes.forEach((mesh, idx) => {
      const mat = mesh.material as THREE.MeshPhysicalMaterial;
      if (idx === index) {
        mat.emissive = new THREE.Color(0x6baf5d);
        mat.emissiveIntensity = 0.45;
        mesh.scale.set(1.08, 1.08, 1.08);
      } else {
        mat.emissive = new THREE.Color(0x000000);
        mat.emissiveIntensity = 0;
        mesh.scale.set(1, 1, 1);
      }
    });
  }

  private onMouseMove(event: MouseEvent): void {
    const rect = this.containerRef.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    this.mouse.targetX = x * 1.5;
    this.mouse.targetY = y * 1.5;

    this.mouseVector.x = x;
    this.mouseVector.y = y;

    this.raycaster.setFromCamera(this.mouseVector, this.camera);
    const intersects = this.raycaster.intersectObjects(this.layerMeshes);
    if (intersects.length > 0) {
      const hit = intersects[0].object as THREE.Mesh;
      const idx = hit.userData['layerIndex'];
      if (idx !== undefined && idx !== this.activeLayerIndex()) {
        this.ngZone.run(() => {
          this.activeLayerIndex.set(idx);
          this.highlightLayer(idx);
        });
      }
    }
  }

  private onMouseLeave(): void {
    this.mouse.targetX = 0;
    this.mouse.targetY = 0;
  }

  private onCanvasClick(): void {
    this.raycaster.setFromCamera(this.mouseVector, this.camera);
    const intersects = this.raycaster.intersectObjects(this.layerMeshes);
    if (intersects.length > 0) {
      this.toggleExploded();
    }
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

      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

      this.camera.position.x = 11 + this.mouse.x;
      this.camera.position.y = 9 + this.mouse.y;
      this.camera.lookAt(0, 0, 0);

      this.mouseSpotlight.position.x = this.mouse.x * 4;
      this.mouseSpotlight.position.z = this.mouse.y * 4;

      if (this.orbitalRings.length >= 2) {
        this.orbitalRings[0].rotation.y += 0.008;
        this.orbitalRings[1].rotation.y -= 0.006;
      }

      for (let i = 0; i < 5; i++) {
        const mesh = this.layerMeshes[i];
        if (mesh) {
          this.layerCurrentY[i] += (this.layerTargetY[i] - this.layerCurrentY[i]) * 0.08;
          mesh.position.y = this.layerCurrentY[i];
          mesh.rotation.z = Math.sin(Date.now() * 0.001 + i) * 0.04;
        }
      }

      if (this.particlesMesh) {
        this.particlesMesh.rotation.y += 0.001;
        const positions = this.particlesMesh.geometry.attributes['position'].array as Float32Array;
        for (let i = 1; i < positions.length; i += 3) {
          positions[i] += 0.006;
          if (positions[i] > 3.8) {
            positions[i] = -3.8;
          }
        }
        this.particlesMesh.geometry.attributes['position'].needsUpdate = true;
      }

      if (this.floorGrid) {
        this.floorGrid.rotation.y += 0.0005;
      }

      this.renderer.render(this.scene, this.camera);
    };

    loop();
  }
}
