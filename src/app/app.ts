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
import { PortfolioService, Project, TechSkill } from './services/portfolio.service';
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

  // Project filtering & modal
  public selectedProjectCategory = signal<string>('All Works');
  public projectCategories = ['All Works', 'Spatial 3D', 'Kinetic Architecture', 'Reactive Systems', 'Brand Experience'];
  public activeModalProject = signal<Project | null>(null);

  // Tech stack / studio disciplines category filtering
  public selectedTechCategory = signal<string>('All Disciplines');
  public techCategories = ['All Disciplines', 'Spatial & 3D', 'Interaction', 'Reactive Data', 'Cloud Systems', 'Design Systems'];

  // Toast notification
  public toastMessage = signal<string | null>(null);
  private toastTimer: any = null;

  // Studio commission inquiry model
  public contactModel = {
    brandName: '',
    email: '',
    scope: 'Spatial 3D Experience',
    timeline: 'Q1 / Q2 2026',
    message: ''
  };
  public contactSending = signal<boolean>(false);
  public contactSent = signal<boolean>(false);

  // Filtered projects computed
  public filteredProjects = computed(() => {
    const cat = this.selectedProjectCategory();
    const list = this.portfolio.projects();
    if (cat === 'All Works') return list;
    return list.filter(p => p.category === cat);
  });

  // Filtered tech skills computed
  public filteredTechSkills = computed(() => {
    const cat = this.selectedTechCategory();
    const list = this.portfolio.techSkills();
    if (cat === 'All Disciplines') return list;
    return list.filter(s => s.category === cat);
  });

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('nexora_theme') as 'dark' | 'light' | null;
      if (savedTheme) {
        this.setTheme(savedTheme);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.setTheme(prefersDark ? 'dark' : 'dark');
      }
    }
  }

  // Theme Toggle
  public toggleTheme(): void {
    this.sound.playClick();
    const next = this.currentTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    this.showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} Mode`);
  }

  private setTheme(theme: 'dark' | 'light'): void {
    this.currentTheme.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('nexora_theme', theme);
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
    this.showToast(enabled ? 'Acoustic Cues Enabled 🔊' : 'Acoustic Cues Muted 🔇');
  }

  // Filter setters
  public setProjectCategory(cat: string): void {
    this.sound.playPop();
    this.selectedProjectCategory.set(cat);
  }

  public setTechCategory(cat: string): void {
    this.sound.playPop();
    this.selectedTechCategory.set(cat);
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

  // Commission inquiry submission
  public submitContactForm(): void {
    if (!this.contactModel.brandName || !this.contactModel.email || !this.contactModel.message) {
      this.showToast('Please provide brand name, email, and project scope.');
      return;
    }

    this.sound.playSuccess();
    this.contactSending.set(true);

    setTimeout(() => {
      this.contactSending.set(false);
      this.contactSent.set(true);
      this.showToast('Commission inquiry transmitted to Nexora Studio! 🚀');

      setTimeout(() => {
        this.contactModel = {
          brandName: '',
          email: '',
          scope: 'Spatial 3D Experience',
          timeline: 'Q1 / Q2 2026',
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
      const sections = ['home', 'manifesto', 'works', 'disciplines', 'trajectory', 'insights', 'commissions'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 220) {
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
