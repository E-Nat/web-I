import { Injectable, signal } from '@angular/core';

export interface Project {
  id: string;
  title: string;
  category: 'Spatial 3D' | 'Kinetic Architecture' | 'Reactive Systems' | 'Brand Experience';
  client: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  metrics: string;
  completionYear: string;
  featured: boolean;
}

export interface TechSkill {
  name: string;
  category: 'Spatial & 3D' | 'Interaction' | 'Reactive Data' | 'Cloud Systems' | 'Design Systems';
  proficiency: number;
  experience: string;
  highlight: string;
}

export interface StudioMilestone {
  period: string;
  title: string;
  partner: string;
  location: string;
  impact: string;
  deliverables: string[];
  technologies: string[];
}

export interface JournalArticle {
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
    name: 'nexora visionary',
    tagline: 'Creative Technology & Digital Experience Studio',
    subtitle: 'Where computational precision converges with sensory design.',
    location: 'Zurich • Tokyo • Phnom Penh • Global Network',
    email: 'hello@nexoravisionary.com',
    github: 'https://github.com/E-Nat/web-I',
    status: 'STUDIO // OPERATIONAL',
    availability: 'Accepting Select Brand Commissions 2026',
    manifesto:
      'nexora visionary operates at the vanguard of creative technology, kinetic motion, and spatial 3D interfaces. We conceive, design, and engineer digital experiences that transcend generic paradigms and establish iconic brand presence.'
  };

  // Flagship Productions & Case Studies (Preserved & Elevated)
  public projects = signal<Project[]>([
    {
      id: 'windmill-haven',
      title: 'Windmill Haven Kinetic Systems',
      category: 'Kinetic Architecture',
      client: 'Aetheric Terraforming Labs',
      subtitle: 'Real-Time WebGL Kinetic Simulation',
      description:
        'An algorithmic spatial installation combining mechanical redstone gearbox dynamics, daylight atmospheric raymarching, and procedural voxel physics inside an interactive browser environment.',
      image: '/assets/images/project-windmill.jpg',
      tags: ['Angular 22', 'Three.js', 'WebGL Shaders', 'Web Audio API', 'Kinetic Physics'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '60 FPS WebGL • 14,200 Interactive Nodes',
      completionYear: '2026',
      featured: true
    },
    {
      id: 'frostpeak-fortress',
      title: 'Frostpeak Glacial Observatory',
      category: 'Spatial 3D',
      client: 'Nordic Astronomical Foundation',
      subtitle: 'Procedural Volumetric Citadel & Celestial Engine',
      description:
        'A spatial mathematical observatory featuring procedural mountain strata generation, glacial ice refraction shaders, and dynamic astronomical constellation alignment.',
      image: '/assets/images/project-snow.jpg',
      tags: ['TypeScript', 'Geometry Compute', 'PBR Shaders', 'Volumetric Voxels'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '28,500 Volumetric Voxels • Sub-10ms LOD',
      completionYear: '2026',
      featured: true
    },
    {
      id: 'sakura-grove',
      title: 'Sakura Grove Sanctuary',
      category: 'Brand Experience',
      client: 'Zenith Interactive Arts',
      subtitle: 'Water Caustics & Particle Physics Pavilion',
      description:
        'An immersive sensory environment displaying fluid computational water reflections, floral turbulence field simulations, and spatialized 3D generative acoustics.',
      image: '/assets/images/project-cherry.jpg',
      tags: ['Angular', 'Three.js', 'Particle Systems', 'Post-Processing', 'Spatial Audio'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '5,000 Particle Physics Stream',
      completionYear: '2025',
      featured: true
    },
    {
      id: 'nether-forge',
      title: 'Nether Forge Core System',
      category: 'Reactive Systems',
      client: 'Vulcan Infrastructure Group',
      subtitle: 'High-Throughput Streaming Telemetry Engine',
      description:
        'An enterprise-grade distributed infrastructure telemetry cockpit equipped with volcanic ambient visualizers, real-time WebSocket state synchronizers, and anomaly prediction models.',
      image: '/assets/images/project-nether.jpg',
      tags: ['RxJS Streams', 'Node.js', 'WebSockets', 'SCSS Glassmorphism'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '< 15ms Global Ingestion Latency',
      completionYear: '2025',
      featured: true
    }
  ]);

  // Studio Pillars & Disciplines
  public techSkills = signal<TechSkill[]>([
    {
      name: 'Spatial Computing & WebGL',
      category: 'Spatial & 3D',
      proficiency: 98,
      experience: 'Core Studio Discipline',
      highlight: 'Custom GLSL shaders, procedural geometries, PBR lighting, and WebGPU pipelines.'
    },
    {
      name: 'Three.js & Canvas 3D',
      category: 'Spatial & 3D',
      proficiency: 95,
      experience: 'Production Proven',
      highlight: 'Particle accelerators, raycast interactivity, camera choreography, and asset streaming.'
    },
    {
      name: 'Reactive Client Architecture',
      category: 'Interaction',
      proficiency: 99,
      experience: 'Angular 22 Mastery',
      highlight: 'Signals reactivity, RxJS pipelines, fine-grained change detection, and tree-shaken bundles.'
    },
    {
      name: 'Kinetic Motion & Micro-interactions',
      category: 'Interaction',
      proficiency: 94,
      experience: 'Design Specialization',
      highlight: 'Spring physics, magnetic cursor interactions, scroll-linked visual storytelling, and fluid typography.'
    },
    {
      name: 'High-Throughput Streaming Backends',
      category: 'Reactive Data',
      proficiency: 92,
      experience: 'Enterprise Scale',
      highlight: 'Node.js, NestJS microservices, Redis Pub/Sub, WebSockets, and distributed message queues.'
    },
    {
      name: 'PostgreSQL & Real-Time Data Stores',
      category: 'Reactive Data',
      proficiency: 89,
      experience: 'Production Proven',
      highlight: 'Timescale telemetry, partitioned schemas, caching layers, and resilient replication.'
    },
    {
      name: 'Cloud Infrastructure & Edge CDNs',
      category: 'Cloud Systems',
      proficiency: 91,
      experience: 'Global Distribution',
      highlight: 'Docker containers, Kubernetes, AWS architecture, Cloudflare Workers, and multi-region routing.'
    },
    {
      name: 'CI/CD Automation & Zero-Downtime',
      category: 'Cloud Systems',
      proficiency: 94,
      experience: 'DevOps Standard',
      highlight: 'Automated test suites, preview environments, semantic versioning, and continuous verification.'
    },
    {
      name: 'Design System Governance & Tokens',
      category: 'Design Systems',
      proficiency: 96,
      experience: 'Studio Standard',
      highlight: 'Figma tokens-to-code pipelines, dark/light semantic theming, and accessibility compliance.'
    }
  ]);

  // Studio Milestones & Trajectory
  public milestones = signal<StudioMilestone[]>([
    {
      period: '2024 — Present',
      title: 'Global Spatial Experience Engineering',
      partner: 'Aura Interactive & Global Tech Brands',
      location: 'Tokyo & Remote',
      impact:
        'Spearheaded bespoke 3D spatial platforms and real-time WebGL configurators, resulting in a 45% reduction in initial payload and multiple international design accolades.',
      deliverables: [
        'Shipped 8 flagship commercial spatial experiences on the modern web.',
        'Developed custom Three.js shader engines for procedural architectural modeling.',
        'Established studio-wide token systems bridging Figma variables with CSS custom properties.'
      ],
      technologies: ['Angular 22', 'Three.js', 'TypeScript', 'GLSL', 'Cloudflare']
    },
    {
      period: '2022 — 2024',
      title: 'Kinetic Web Platforms & Distributed Dashboards',
      partner: 'Vertex Digital Group',
      location: 'Phnom Penh & Zurich',
      impact:
        'Engineered enterprise collaboration engines and high-frequency financial visualization interfaces with 99.99% availability.',
      deliverables: [
        'Built real-time telemetry pipelines handling 20,000+ simultaneous WebSocket connections.',
        'Created multi-tenant design system deployed across 14 enterprise suites.'
      ],
      technologies: ['Angular', 'RxJS', 'NestJS', 'PostgreSQL', 'Redis', 'Docker']
    },
    {
      period: '2020 — 2022',
      title: 'Founding of the Creative Technology Collective',
      partner: 'Nexora Core Research',
      location: 'Global',
      impact:
        'Established nexora visionary as a boutique studio at the frontier of creative development, digital artistry, and performant web architecture.',
      deliverables: [
        'Delivered 25+ successful client engagements across Europe, Asia, and North America.',
        'Achieved average Google Lighthouse scores of 98+ across all production builds.'
      ],
      technologies: ['TypeScript', 'Three.js', 'SCSS', 'Node.js', 'AWS']
    }
  ]);

  // Research Papers & Studio Insights
  public journalArticles = signal<JournalArticle[]>([
    {
      id: 'spatial-webgl-dimension',
      title: 'Inventing the Next Dimension: Spatial WebGL in Modern Brand Experiences',
      date: 'Jan 2026',
      readTime: '6 min read',
      summary:
        'How modern studios leverage Three.js, procedural compute shaders, and decoupled render loops to deliver cinematic 60 FPS interactive visual storytelling in the browser.',
      tags: ['Spatial Computing', 'Three.js', 'Creative Direction']
    },
    {
      id: 'kinetic-motion-principles',
      title: 'The Kinetic Studio: Designing Meaningful Micro-interactions Over Superficial Flourish',
      date: 'Nov 2025',
      readTime: '5 min read',
      summary:
        'Why spring physics, tactile acoustic cues, and intentional motion design build deeper emotional resonance with users than generic templates.',
      tags: ['Motion Design', 'UI/UX', 'Interaction']
    },
    {
      id: 'token-governance-manifesto',
      title: 'The Dual-Palette Manifesto: Semantic Color Tokens Across Contrast Modalities',
      date: 'Aug 2025',
      readTime: '4 min read',
      summary:
        'A comprehensive framework for engineering harmonious dark and light studio palettes using CSS custom properties and disciplined typography hierarchy.',
      tags: ['Design Systems', 'Tokens', 'Architecture']
    }
  ]);
}
