import { Injectable, signal } from '@angular/core';

export interface Project {
  id: string;
  title: string;
  category: 'Web Applications' | 'Creative 3D' | 'Architecture' | 'Cloud Systems';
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
  category: 'Frontend' | 'Mobile' | 'Backend' | 'DevOps' | 'Tools';
  proficiency: number;
  experience: string;
  iconName: string;
  highlight: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  details: string;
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
  // Developer metadata
  public developerInfo = {
    name: 'E-Nat',
    title: 'Senior Full-Stack & Creative Developer',
    location: 'Phnom Penh, Cambodia & Remote Worldwide',
    email: 'soknyenat1@gmail.com',
    github: 'https://github.com/E-Nat',
    availability: 'Available for Q1 / Q2 Projects',
    bio: 'Senior Full-Stack Engineer and Creative Technologist specializing in Angular, TypeScript, Three.js WebGL, and scalable microservices. Bridging technical rigor with fluid interaction design to build memorable digital products.'
  };

  // Projects list (Preserving existing data + enriching with links & tech)
  public projects = signal<Project[]>([
    {
      id: 'windmill-haven',
      title: 'Windmill Haven Engineering',
      category: 'Creative 3D',
      subtitle: 'WebGL Kinetic Architecture & Automation',
      description: 'An interactive 3D environmental simulation featuring kinetic rotational gearboxes, real-time lighting calculations, and algorithmic harvesting models built with Three.js and Angular.',
      image: '/assets/images/project-windmill.jpg',
      tags: ['Angular 22', 'Three.js', 'TypeScript', 'GLSL Shaders', 'Web Audio'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '60 FPS WebGL • 14.2k Entities',
      completionYear: '2026',
      featured: true
    },
    {
      id: 'frostpeak-fortress',
      title: 'Frostpeak Citadel & Observatory',
      category: 'Architecture',
      subtitle: 'Distributed Structural Modeling System',
      description: 'A mathematical citadel modeling project implementing procedural geometry generation, astronomical constellation mapping, and sub-second level-of-detail rendering.',
      image: '/assets/images/project-snow.jpg',
      tags: ['TypeScript', 'WebGL', 'State Management', 'Geometry Compute'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '28.5k Volumetric Voxels',
      completionYear: '2026',
      featured: true
    },
    {
      id: 'sakura-grove',
      title: 'Sakura Grove Sanctuary',
      category: 'Creative 3D',
      subtitle: 'Zen Water Caustics & Particle Physics',
      description: 'A real-time environmental experience showcasing compute-shader water surface caustics, soft particle physics for blossoming petals, and spatial 3D audio.',
      image: '/assets/images/project-cherry.jpg',
      tags: ['Angular', 'Three.js', 'Particle Systems', 'Post-Processing'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '5,000 Concurrent Particles',
      completionYear: '2025',
      featured: true
    },
    {
      id: 'nether-forge',
      title: 'Nether Forge Core System',
      category: 'Cloud Systems',
      subtitle: 'High-Throughput Reactive Monitoring Engine',
      description: 'An enterprise infrastructure control center with dark volcanic styling, streaming WebSockets metrics, and anomaly detection over distributed node clusters.',
      image: '/assets/images/project-nether.jpg',
      tags: ['RxJS', 'Node.js', 'WebSockets', 'SCSS Glassmorphism'],
      githubUrl: 'https://github.com/E-Nat/web-I',
      demoUrl: 'https://github.com/E-Nat/web-I',
      metrics: '< 15ms Ingestion Latency',
      completionYear: '2025',
      featured: true
    }
  ]);

  // Tech Stack Showcase
  public techSkills = signal<TechSkill[]>([
    // Frontend
    { name: 'Angular', category: 'Frontend', proficiency: 98, experience: '6+ Years', iconName: 'angular', highlight: 'Signals, RxJS, Hydration, Microfrontends' },
    { name: 'TypeScript', category: 'Frontend', proficiency: 96, experience: '6+ Years', iconName: 'typescript', highlight: 'Advanced Generics, Strict Typing, AST' },
    { name: 'Three.js / WebGL', category: 'Frontend', proficiency: 88, experience: '4+ Years', iconName: 'threejs', highlight: 'Custom Shaders, PBR Materials, Optimization' },
    { name: 'RxJS', category: 'Frontend', proficiency: 94, experience: '5+ Years', iconName: 'rxjs', highlight: 'Reactive Streams, Custom Operators, Schedulers' },
    { name: 'Tailwind & SCSS', category: 'Frontend', proficiency: 95, experience: '6+ Years', iconName: 'sass', highlight: 'Design Systems, Fluid Typography, Themes' },

    // Mobile
    { name: 'Flutter', category: 'Mobile', proficiency: 90, experience: '4+ Years', iconName: 'flutter', highlight: 'Riverpod, Custom RenderObjects, Animations' },
    { name: 'React Native', category: 'Mobile', proficiency: 86, experience: '3+ Years', iconName: 'react', highlight: 'Fabric Engine, TurboModules, Reanimated' },
    { name: 'Ionic / Capacitor', category: 'Mobile', proficiency: 92, experience: '5+ Years', iconName: 'ionic', highlight: 'Hardware Plugins, PWA, Biometric Auth' },

    // Backend
    { name: 'Node.js & NestJS', category: 'Backend', proficiency: 92, experience: '5+ Years', iconName: 'nodejs', highlight: 'Microservices, Event-Driven, Guard Architecture' },
    { name: 'PostgreSQL', category: 'Backend', proficiency: 88, experience: '5+ Years', iconName: 'postgres', highlight: 'Indexing, Partitioning, Complex Aggregates' },
    { name: 'Redis', category: 'Backend', proficiency: 90, experience: '4+ Years', iconName: 'redis', highlight: 'Caching Layers, Pub/Sub, Rate Limiting' },
    { name: 'Python & FastAPI', category: 'Backend', proficiency: 84, experience: '3+ Years', iconName: 'python', highlight: 'Async Endpoints, Pydantic, Model Serving' },

    // DevOps
    { name: 'Docker & Podman', category: 'DevOps', proficiency: 90, experience: '5+ Years', iconName: 'docker', highlight: 'Multi-stage builds, Slim images, Compose' },
    { name: 'Kubernetes', category: 'DevOps', proficiency: 82, experience: '3+ Years', iconName: 'kubernetes', highlight: 'Deployments, Ingress Controllers, Helm' },
    { name: 'CI/CD Pipelines', category: 'DevOps', proficiency: 94, experience: '5+ Years', iconName: 'github', highlight: 'GitHub Actions, Automated Testing, Semantic Releases' },
    { name: 'AWS Cloud', category: 'DevOps', proficiency: 86, experience: '4+ Years', iconName: 'aws', highlight: 'ECS, S3, CloudFront, Lambda, Route53' },

    // Tools
    { name: 'Figma', category: 'Tools', proficiency: 92, experience: '5+ Years', iconName: 'figma', highlight: 'Component Libraries, Tokens, Motion Prototyping' },
    { name: 'Git & Monorepos', category: 'Tools', proficiency: 96, experience: '6+ Years', iconName: 'git', highlight: 'Nx, Turborepo, Conventional Commits, Rebase' },
    { name: 'Testing & QA', category: 'Tools', proficiency: 90, experience: '5+ Years', iconName: 'testing', highlight: 'Playwright, Jest, Karma, Cypress' }
  ]);

  // Professional Experience
  public experience = signal<ExperienceItem[]>([
    {
      period: '2023 — Present',
      role: 'Staff / Lead Front-End Engineer',
      company: 'Aura Digital Labs',
      location: 'Remote',
      type: 'Full-Time',
      description: 'Directed the frontend architecture for cloud analytics platforms, driving a 45% reduction in initial bundle sizes and implementing interactive 3D WebGL data visualizations.',
      achievements: [
        'Migrated core enterprise suites to modern Angular standalone architecture with Signals.',
        'Mentored 12+ developers and authored comprehensive UI design system guidelines.',
        'Engineered an interactive 3D topology map with Three.js supporting 10,000+ live nodes.'
      ],
      techStack: ['Angular', 'TypeScript', 'Three.js', 'RxJS', 'Tailwind', 'Docker']
    },
    {
      period: '2021 — 2023',
      role: 'Senior Full-Stack Developer',
      company: 'Vertex Creative Technologies',
      location: 'Phnom Penh',
      type: 'Full-Time',
      description: 'Spearheaded full-stack application development for cross-platform products across mobile (Flutter/Ionic) and web, achieving 99.9% production reliability.',
      achievements: [
        'Built real-time collaborative workspace tools with WebSockets and Redis Pub/Sub.',
        'Architected automated end-to-end integration pipelines saving 15 hours weekly.',
        'Crafted bespoke micro-interactions and smooth kinetic motion design.'
      ],
      techStack: ['Angular', 'NestJS', 'Flutter', 'PostgreSQL', 'Redis', 'AWS']
    },
    {
      period: '2019 — 2021',
      role: 'Software Engineer',
      company: 'Nexus Software Studio',
      location: 'Phnom Penh',
      type: 'Full-Time',
      description: 'Delivered high-traffic client portals, single-page applications, and REST API microservices with rigorous test coverage.',
      achievements: [
        'Delivered 18+ web applications on schedule and within client specification.',
        'Boosted client Google Lighthouse performance scores from 62 to 98.'
      ],
      techStack: ['TypeScript', 'Angular', 'Node.js', 'SCSS', 'Docker']
    }
  ]);

  // Education & Accreditations
  public education = signal<EducationItem[]>([
    {
      period: '2015 — 2019',
      degree: 'B.S. in Computer Science & Software Engineering',
      institution: 'Royal University of Phnom Penh (RUPP)',
      details: 'Graduated with Honors. Specialization in Algorithms, Distributed Systems, and Human-Computer Interaction.'
    },
    {
      period: '2022',
      degree: 'AWS Certified Solutions Architect – Associate',
      institution: 'Amazon Web Services',
      details: 'Cloud architecture, resilience, high availability, and secure multi-tier systems.'
    }
  ]);

  // Journal Articles / Insights
  public journalArticles = signal<JournalArticle[]>([
    {
      id: 'angular-3d-architecture',
      title: 'Architecting Performant 3D WebGL Experiences in Modern Angular',
      date: 'Jan 2026',
      readTime: '6 min read',
      summary: 'How to cleanly decouple Three.js render loops from the Angular change detection zone for 60 FPS performance without memory leaks.',
      tags: ['Angular 22', 'Three.js', 'Performance', 'WebGL']
    },
    {
      id: 'signals-state-evolution',
      title: 'Beyond Component State: Signals-Driven Enterprise Workflows',
      date: 'Nov 2025',
      readTime: '5 min read',
      summary: 'Practical patterns for utilizing Angular computed signals, effects, and linked signals for predictable asynchronous state.',
      tags: ['Architecture', 'Signals', 'TypeScript']
    },
    {
      id: 'design-system-tokens',
      title: 'The Anatomy of a Modern Dark/Light Design Token Architecture',
      date: 'Aug 2025',
      readTime: '4 min read',
      summary: 'A disciplined approach to semantic CSS custom properties, contrast accessibility, and subtle glassmorphism.',
      tags: ['CSS', 'SCSS', 'Design Systems']
    }
  ]);
}
