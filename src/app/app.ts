import {
  Component,
  inject,
  signal,
  computed,
  HostListener,
  OnInit,
  AfterViewInit,
  PLATFORM_ID
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService, Project } from './services/portfolio.service';
import { SoundService } from './services/sound.service';
import { DeveloperCoreComponent } from './components/developer-core/developer-core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, DeveloperCoreComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, AfterViewInit {
  public portfolio = inject(PortfolioService);
  public sound = inject(SoundService);
  private platformId = inject(PLATFORM_ID);

  // Theme signal ('light' by default to match the Blockfolio design image, with 'dark' option)
  public currentTheme = signal<'light' | 'dark'>('light');

  // Navigation state
  public activeSection = signal<string>('home');
  public isMobileMenuOpen = signal<boolean>(false);
  public isScrolled = signal<boolean>(false);

  // Hero visual mode: '3d' (Interactive Three.js Core) or 'scenic' (Minecraft Landscape)
  public heroVisualMode = signal<'3d' | 'scenic'>('3d');

  // Reel modal state
  public isReelOpen = signal<boolean>(false);

  // Project modal state
  public activeModalProject = signal<Project | null>(null);

  // Toast notification
  public toastMessage = signal<string | null>(null);
  private toastTimer: any = null;

  // Active color swatch in styleguide
  public activePaletteColor = signal<string>('#6BAF5D');

  // Commission inquiry form model
  public contactModel = {
    builderName: '',
    email: '',
    biomeScope: 'Plains Biome (Kinetic Architecture)',
    blockBudget: '15,000 - 50,000 Blocks',
    message: ''
  };
  public contactSending = signal<boolean>(false);
  public contactSent = signal<boolean>(false);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('blockfolio_theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        this.setTheme(savedTheme);
      } else {
        // Default to light to match the Blockfolio reference image
        this.setTheme('light');
      }
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupScrollObserver();
    }
  }

  // Set up IntersectionObserver for scroll-reveal animations
  private setupScrollObserver(): void {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => observer.observe(el));
  }

  // Theme Toggle (Light Meadow vs. Dark Forest)
  public toggleTheme(): void {
    this.sound.playClick();
    const next = this.currentTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    this.showToast(next === 'light' ? 'Light Meadow Theme ☀️' : 'Dark Forest Theme 🌲');
  }

  private setTheme(theme: 'light' | 'dark'): void {
    this.currentTheme.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('blockfolio_theme', theme);
    }
  }

  // Smooth scroll navigation with mobile menu auto-close
  public scrollTo(sectionId: string): void {
    this.sound.playClick();
    this.activeSection.set(sectionId);
    this.isMobileMenuOpen.set(false);
    this.unlockBodyScroll();

    if (isPlatformBrowser(this.platformId)) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  // Mobile menu drawer toggle
  public toggleMobileMenu(): void {
    this.sound.playClick();
    const next = !this.isMobileMenuOpen();
    this.isMobileMenuOpen.set(next);

    if (next) {
      this.lockBodyScroll();
    } else {
      this.unlockBodyScroll();
    }
  }

  private lockBodyScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  private unlockBodyScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  // Audio FX toggle
  public toggleSound(): void {
    const enabled = this.sound.toggleSound();
    this.showToast(enabled ? 'Audio FX Enabled 🔊' : 'Audio FX Muted 🔇');
  }

  // Hero visual toggle (3D Core vs Scenic Landscape)
  public setHeroVisualMode(mode: '3d' | 'scenic'): void {
    this.sound.playPop();
    this.heroVisualMode.set(mode);
  }

  // Copy Color Hex & show toast
  public copyColor(hex: string, label: string): void {
    this.sound.playPop();
    this.activePaletteColor.set(hex);
    if (isPlatformBrowser(this.platformId)) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(hex);
      }
    }
    this.showToast(`Copied ${label} (${hex}) to clipboard! 📋`);
  }

  // Project modal
  public openProjectModal(project: Project): void {
    this.sound.playPop();
    this.activeModalProject.set(project);
    this.lockBodyScroll();
  }

  public closeProjectModal(): void {
    this.sound.playClick();
    this.activeModalProject.set(null);
    this.unlockBodyScroll();
  }

  // Watch reel modal
  public openReelModal(): void {
    this.sound.playPop();
    this.isReelOpen.set(true);
    this.lockBodyScroll();
  }

  public closeReelModal(): void {
    this.sound.playClick();
    this.isReelOpen.set(false);
    this.unlockBodyScroll();
  }

  // Creeper playful click reaction
  public triggerCreeperSwell(): void {
    this.sound.playExplode();
    this.showToast('Creeper peeked from the grass! 🍃');
  }

  // Spawn station commission submission
  public submitContactForm(): void {
    if (!this.contactModel.builderName || !this.contactModel.email || !this.contactModel.message) {
      this.showToast('Please fill out your Builder Name, Email, and Project Details.');
      return;
    }

    this.sound.playSuccess();
    this.contactSending.set(true);

    setTimeout(() => {
      this.contactSending.set(false);
      this.contactSent.set(true);
      this.showToast('Commission dispatched to Blockfolio Guild! 🚀');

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
    }, 900);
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
      this.isScrolled.set(window.scrollY > 30);

      // Section tracking
      const sections = ['home', 'about', 'projects', 'quote', 'journal', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 140) {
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
    if (this.isReelOpen()) this.closeReelModal();
    if (this.isMobileMenuOpen()) {
      this.isMobileMenuOpen.set(false);
      this.unlockBodyScroll();
    }
  }
}
