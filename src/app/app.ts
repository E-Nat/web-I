import {
  Component,
  inject,
  signal,
  computed,
  HostListener,
  OnInit,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService, Project, BiomeLabSkill } from './services/portfolio.service';
import { SoundService } from './services/sound.service';
import { DeveloperCoreComponent } from './components/developer-core/developer-core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, DeveloperCoreComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  public portfolio = inject(PortfolioService);
  public sound = inject(SoundService);
  private platformId = inject(PLATFORM_ID);

  // Theme signal ('dark' | 'light')
  public currentTheme = signal<'dark' | 'light'>('dark');

  // Navigation state
  public activeSection = signal<string>('home');
  public isMobileMenuOpen = signal<boolean>(false);
  public isScrolled = signal<boolean>(false);

  // Creations category filtering & modal
  public selectedBiome = signal<string>('All Biomes');
  public biomeCategories = ['All Biomes', 'Plains Biome', 'Snowy Slopes', 'Cherry Grove', 'Nether Wastes'];
  public activeModalProject = signal<Project | null>(null);

  // Biome lab tier filtering
  public selectedTier = signal<string>('All Tiers');
  public skillTiers = ['All Tiers', 'Emerald Tier', 'Redstone Tier', 'Diamond Tier', 'Obsidian Tier', 'Lapis Tier'];

  // Toast notification
  public toastMessage = signal<string | null>(null);
  private toastTimer: any = null;

  // Spawn station commission inquiry model
  public contactModel = {
    builderName: '',
    email: '',
    biomeScope: 'Plains Biome (Kinetic Architecture)',
    blockBudget: '15,000 - 50,000 Blocks',
    message: ''
  };
  public contactSending = signal<boolean>(false);
  public contactSent = signal<boolean>(false);

  // Filtered projects computed
  public filteredProjects = computed(() => {
    const biome = this.selectedBiome();
    const list = this.portfolio.projects();
    if (biome === 'All Biomes') return list;
    return list.filter(p => p.category === biome);
  });

  // Filtered biome skills computed
  public filteredBiomeSkills = computed(() => {
    const tier = this.selectedTier();
    const list = this.portfolio.biomeSkills();
    if (tier === 'All Tiers') return list;
    return list.filter(s => s.category === tier);
  });

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('nexora_creeper_theme') as 'dark' | 'light' | null;
      if (savedTheme) {
        this.setTheme(savedTheme);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.setTheme(prefersDark ? 'dark' : 'dark');
      }
    }
  }

  // Theme Toggle (Dark Forest vs. Daylight Meadow)
  public toggleTheme(): void {
    this.sound.playClick();
    const next = this.currentTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    this.showToast(next === 'dark' ? 'Deep Forest Biome Mode 🌲' : 'Daylight Meadow Biome Mode ☀️');
  }

  private setTheme(theme: 'dark' | 'light'): void {
    this.currentTheme.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('nexora_creeper_theme', theme);
    }
  }

  // Smooth scroll navigation
  public scrollTo(sectionId: string): void {
    this.sound.playClick();
    this.activeSection.set(sectionId);
    this.isMobileMenuOpen.set(false);

    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  public toggleMobileMenu(): void {
    this.sound.playClick();
    this.isMobileMenuOpen.update(v => !v);
  }

  // Audio FX toggle
  public toggleSound(): void {
    const enabled = this.sound.toggleSound();
    this.showToast(enabled ? 'Minecraft Audio FX Enabled 🔊' : 'Audio FX Muted 🔇');
  }

  // Filter setters
  public setBiomeFilter(biome: string): void {
    this.sound.playPop();
    this.selectedBiome.set(biome);
  }

  public setTierFilter(tier: string): void {
    this.sound.playPop();
    this.selectedTier.set(tier);
  }

  // Project Modal
  public openProjectModal(project: Project): void {
    this.sound.playPop();
    this.activeModalProject.set(project);
  }

  public closeProjectModal(): void {
    this.sound.playClick();
    this.activeModalProject.set(null);
  }

  // Spawn station commission submission
  public submitContactForm(): void {
    if (!this.contactModel.builderName || !this.contactModel.email || !this.contactModel.message) {
      this.showToast('Please provide your Builder Name, Email, and Project Details.');
      return;
    }

    this.sound.playSuccess();
    this.contactSending.set(true);

    setTimeout(() => {
      this.contactSending.set(false);
      this.contactSent.set(true);
      this.showToast('Transmission delivered to Creeper Spawn Station! 💥');

      setTimeout(() => {
        this.contactModel = {
          builderName: '',
          email: '',
          biomeScope: 'Plains Biome (Kinetic Architecture)',
          blockBudget: '15,000 - 50,000 Blocks',
          message: ''
        };
        this.contactSent.set(false);
      }, 3500);
    }, 1000);
  }

  // Toast notification helper
  public showToast(msg: string): void {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastMessage.set(msg);
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 3200);
  }

  @HostListener('window:scroll')
  public onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 40);

      // Section tracking
      const sections = ['home', 'manifesto', 'creations', 'biomes', 'chronicles', 'notes', 'spawn'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 240) {
            this.activeSection.set(id);
            break;
          }
        }
      }
    }
  }

  @HostListener('document:keydown.escape')
  public onEsc(): void {
    if (this.activeModalProject()) this.closeProjectModal();
    if (this.isMobileMenuOpen()) this.isMobileMenuOpen.set(false);
  }
}
