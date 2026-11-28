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
  public selectedProjectCategory = signal<string>('All');
  public projectCategories = ['All', 'Web Applications', 'Creative 3D', 'Architecture', 'Cloud Systems'];
  public activeModalProject = signal<Project | null>(null);

  // Tech stack category filtering
  public selectedTechCategory = signal<string>('All');
  public techCategories = ['All', 'Frontend', 'Mobile', 'Backend', 'DevOps', 'Tools'];

  // Toast notification
  public toastMessage = signal<string | null>(null);
  private toastTimer: any = null;

  // Contact form model
  public contactModel = {
    name: '',
    email: '',
    service: 'Full-Stack Architecture',
    budget: '$5k - $15k',
    message: ''
  };
  public contactSending = signal<boolean>(false);
  public contactSent = signal<boolean>(false);

  // Filtered projects computed
  public filteredProjects = computed(() => {
    const cat = this.selectedProjectCategory();
    const list = this.portfolio.projects();
    if (cat === 'All') return list;
    return list.filter(p => p.category === cat);
  });

  // Filtered tech skills computed
  public filteredTechSkills = computed(() => {
    const cat = this.selectedTechCategory();
    const list = this.portfolio.techSkills();
    if (cat === 'All') return list;
    return list.filter(s => s.category === cat);
  });

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Restore theme preference
      const savedTheme = localStorage.getItem('blockfolio_theme') as 'dark' | 'light' | null;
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
      localStorage.setItem('blockfolio_theme', theme);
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
    this.showToast(enabled ? 'Sound FX Enabled 🔊' : 'Sound FX Muted 🔇');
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

  // Contact form submission
  public submitContactForm(): void {
    if (!this.contactModel.name || !this.contactModel.email || !this.contactModel.message) {
      this.showToast('Please fill in all required fields.');
      return;
    }

    this.sound.playSuccess();
    this.contactSending.set(true);

    setTimeout(() => {
      this.contactSending.set(false);
      this.contactSent.set(true);
      this.showToast('Message transmitted successfully! 🚀');

      setTimeout(() => {
        this.contactModel = {
          name: '',
          email: '',
          service: 'Full-Stack Architecture',
          budget: '$5k - $15k',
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
      const sections = ['home', 'about', 'projects', 'tech-stack', 'experience', 'journal', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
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
