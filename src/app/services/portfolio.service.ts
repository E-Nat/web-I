import { Injectable, signal } from '@angular/core';

export interface Project {
  id: string;
  title: string;
  category: 'Plains Biome' | 'Snowy Slopes' | 'Cherry Grove' | 'Nether Wastes';
  biome: string;
  client: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  metrics: string;
  blocksUsed: string;
  completionYear: string;
  featured: boolean;
}

export interface BiomeLabSkill {
  name: string;
  category: 'Emerald Tier' | 'Redstone Tier' | 'Diamond Tier' | 'Obsidian Tier' | 'Lapis Tier';
  icon: string;
  proficiency: number;
  experience: string;
  highlight: string;
}

export interface ChronicleMilestone {
  period: string;
  title: string;
  biome: string;
  impact: string;
  deliverables: string[];
  blockTypes: string[];
}

export interface FieldNote {
  id: string;
  title: string;
  date: string;
  readTime: string;
  summary: string;
  tags: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // Brand Metadata
  public studioInfo = {
    name: 'NEXORA VISIONARY',
    tagline: 'Minecraft Creeper Creative Technology & Voxel Laboratory',
    subtitle: 'Quiet precision. Volatile creative impact.',
    location: 'Spawn Point • Overworld Biomes • Global Network',
    email: 'creeper@nexoravisionary.com',
    github: 'https://github.com/E-Nat/web-I',
    status: 'CREEPER_ENGINE // CHARGED & NOMINAL',
    availability: 'Accepting Custom World Builds 2026',
    manifesto:
      'We channel the iconic spirit of the Minecraft Creeper: understated stealth until the exact moment of explosive creative innovation. We forge pixel-perfect voxel worlds, real-time 3D web engines, and sensory digital brand experiences.'
  };

  // Flagship Creations (Preserved & Elevated)
  public projects = signal<Project[]>([
    {
      id: 'windmill-haven',
      title: 'Windmill Haven Kinetic Biome',
      category: 'Plains Biome',
      biome: 'Plains Biome',
      client: 'Aetheric Terraforming Guild',
      subtitle: 'Real-Time WebGL Kinetic Voxel Simulation',
      description:
        'A full-scale kinetic plains installation combining mechanical redstone gearbox dynamics, daylight atmospheric raymarching, and procedural voxel harvesting inside an interactive browser environment.',
      image: '/assets/images/project-windmill.jpg',
      tags: ['Angular 22', 'Three.js', 'WebGL Shaders', 'Web Audio API', 'Kinetic Physics'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '60 FPS WebGL • 14,280 Blocks',
      blocksUsed: '14,280 Blocks',
      completionYear: '2026',
      featured: true
    },
    {
      id: 'frostpeak-citadel',
      title: 'Frostpeak Glacial Citadel',
      category: 'Snowy Slopes',
      biome: 'Snowy Slopes Biome',
      client: 'Nordic Astronomical Foundation',
      subtitle: 'Procedural Volumetric Citadel & Celestial Engine',
      description:
        'A mathematical glacial citadel featuring procedural mountain strata generation, packed ice refraction shaders, and dynamic astronomical constellation alignment across starry skies.',
      image: '/assets/images/project-snow.jpg',
      tags: ['TypeScript', 'Geometry Compute', 'Blue Ice Shaders', 'Volumetric Voxels'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '28,500 Volumetric Blocks • Sub-10ms LOD',
      blocksUsed: '28,500 Blocks',
      completionYear: '2026',
      featured: true
    },
    {
      id: 'sakura-grove',
      title: 'Sakura Grove Blossom Pavilion',
      category: 'Cherry Grove',
      biome: 'Cherry Grove Biome',
      client: 'Zenith Interactive Arts',
      subtitle: 'Water Caustics & Petal Physics Pavilion',
      description:
        'A tranquil sensory environment displaying fluid computational water reflections, flowering sakura petal turbulence fields, and spatialized 3D generative acoustics.',
      image: '/assets/images/project-cherry.jpg',
      tags: ['Angular', 'Three.js', 'Particle Systems', 'Post-Processing', 'Spatial Audio'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '5,000 Particle Physics Stream',
      blocksUsed: '19,740 Blocks',
      completionYear: '2025',
      featured: true
    },
    {
      id: 'nether-forge',
      title: 'Nether Forge Molten Core',
      category: 'Nether Wastes',
      biome: 'Nether Wastes Biome',
      client: 'Vulcan Infrastructure Group',
      subtitle: 'High-Throughput Molten Telemetry Cockpit',
      description:
        'An enterprise distributed telemetry engine equipped with volcanic ambient visualizers, real-time WebSocket state synchronizers, and anomaly prediction models built over ancient debris foundations.',
      image: '/assets/images/project-nether.jpg',
      tags: ['RxJS Streams', 'Node.js', 'WebSockets', 'Blackstone Glassmorphism'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '< 15ms Global Ingestion Latency',
      blocksUsed: '36,100 Blocks',
      completionYear: '2025',
      featured: true
    }
  ]);

  // Biome Labs (Skills & Capabilities)
  public biomeSkills = signal<BiomeLabSkill[]>([
    {
      name: 'Spatial 3D & GLSL Shaders',
      category: 'Emerald Tier',
      icon: '💎',
      proficiency: 98,
      experience: 'Emerald Mastery',
      highlight: 'Custom GLSL voxel shaders, procedural terrain generation, PBR lighting, and WebGPU graphics.'
    },
    {
      name: 'Three.js Interactive Voxel Engine',
      category: 'Emerald Tier',
      icon: '🟢',
      proficiency: 96,
      experience: '60 FPS Standard',
      highlight: 'Procedural Creeper anatomy, particle accelerators, camera choreography, and asset streaming.'
    },
    {
      name: 'Redstone Telemetry & Reactive Streams',
      category: 'Redstone Tier',
      icon: '🔴',
      proficiency: 99,
      experience: 'Redstone Mastery',
      highlight: 'Signals reactivity, RxJS pipelines, fine-grained state detection, and tree-shaken bundles.'
    },
    {
      name: 'Kinetic Motion & Acoustic Feedback',
      category: 'Diamond Tier',
      icon: '✨',
      proficiency: 95,
      experience: 'Diamond Craft',
      highlight: 'Creeper swell physics, magnetic cursor interactions, scroll-linked storytelling, and Web Audio.'
    },
    {
      name: 'Streaming Backends & Microservices',
      category: 'Redstone Tier',
      icon: '⚡',
      proficiency: 92,
      experience: 'High-Throughput',
      highlight: 'Node.js, NestJS microservices, Redis Pub/Sub, WebSockets, and distributed message queues.'
    },
    {
      name: 'Obsidian Cloud Infrastructure & Edge',
      category: 'Obsidian Tier',
      icon: '🛡️',
      proficiency: 94,
      experience: 'Obsidian Resilience',
      highlight: 'Docker containers, Kubernetes, AWS architecture, Cloudflare Workers, and multi-region routing.'
    },
    {
      name: 'Pixel Design Systems & Token Governance',
      category: 'Lapis Tier',
      icon: '🔷',
      proficiency: 97,
      experience: 'Lapis Precision',
      highlight: 'Figma token-to-code pipelines, dual-palette contrast modalities, and pixel-grid accessibility.'
    }
  ]);

  // Chronicles & Milestones
  public chronicles = signal<ChronicleMilestone[]>([
    {
      period: '2024 — Present',
      title: 'The Creeper Vanguard // Global Spatial Deployments',
      biome: 'Deep Green Biome & Remote',
      impact:
        'Spearheaded bespoke 3D spatial platforms and real-time WebGL voxel environments, delivering 45% payload reductions and global gaming design honors.',
      deliverables: [
        'Shipped 12 flagship commercial voxel web experiences.',
        'Engineered procedural Three.js Creeper animation engines with head tracking.',
        'Standardized dual-contrast token governance for green-dominant gaming web apps.'
      ],
      blockTypes: ['Emerald Block', 'Moss Stone', 'Beacon', 'Command Block']
    },
    {
      period: '2022 — 2024',
      title: 'Redstone Telemetry Systems & Kinetic Platforms',
      biome: 'Plains Biome & Zurich',
      impact:
        'Engineered enterprise collaboration engines and high-frequency real-time telemetry dashboards maintaining 99.99% uptime.',
      deliverables: [
        'Engineered real-time telemetry pipelines handling 20,000+ simultaneous WebSocket connections.',
        'Crafted multi-tenant pixel design systems deployed across 14 enterprise suites.'
      ],
      blockTypes: ['Redstone Wire', 'Observer Block', 'Repeater', 'Quartz']
    },
    {
      period: '2020 — 2022',
      title: 'Genesis of the Voxel Laboratory',
      biome: 'Forest Biome',
      impact:
        'Established NEXORA VISIONARY as a boutique studio at the frontier of creative technology, Minecraft aesthetics, and performant web architecture.',
      deliverables: [
        'Completed 25+ successful client world commissions across Europe and Asia.',
        'Maintained average Google Lighthouse scores of 98+ across all production builds.'
      ],
      blockTypes: ['Oak Wood', 'Crafting Table', 'Grass Block', 'Iron Ingot']
    }
  ]);

  // Field Notes & Research
  public fieldNotes = signal<FieldNote[]>([
    {
      id: 'creeper-voxel-kinetic',
      title: 'The Anatomy of the Creeper Swell: Kinetic Physics in Three.js',
      date: 'Jan 2026',
      readTime: '6 min read',
      summary:
        'Deconstructing the mathematical swell curve, flash luminance, and particle dispersion physics of the iconic Minecraft Creeper inside a real-time browser WebGL canvas.',
      tags: ['Creeper Physics', 'Three.js', 'Motion Design']
    },
    {
      id: 'green-palette-contrast',
      title: 'Dominant Green Design: Engineering Contrast in Minecraft Aesthetics',
      date: 'Nov 2025',
      readTime: '5 min read',
      summary:
        'How to maintain strict WCAG AAA legibility while utilizing vibrant Creeper green (#65B82E), glowing lime (#8FE34B), and deep forest charcoal surfaces.',
      tags: ['Color Theory', 'Accessibility', 'Creeper Identity']
    },
    {
      id: 'redstone-signals-architecture',
      title: 'Redstone Telemetry: Reactive Signals in Modern Angular 22',
      date: 'Aug 2025',
      readTime: '4 min read',
      summary:
        'Leveraging Angular Signals and RxJS streams to choreograph high-frequency real-time data flows without triggering unnecessary change detection cycles.',
      tags: ['Angular 22', 'Signals', 'Redstone Systems']
    }
  ]);
}
