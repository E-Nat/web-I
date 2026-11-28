import { Component, inject, signal, computed, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService, Project, ColorSwatch } from './services/portfolio.service';
import { SoundService } from './services/sound.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private portfolioService = inject(PortfolioService);
  public sound = inject(SoundService);

  // Data from service
  public projects = this.portfolioService.projects;
  public colorSwatches = this.portfolioService.colorSwatches;

  // Active navigation section
  public activeNav = signal<string>('home');

  // Carousel index for featured projects
  public activeProjectIndex = signal<number>(0);

  // Modals state
  public selectedProject = signal<Project | null>(null);
  public isReelOpen = signal<boolean>(false);
  public isContactOpen = signal<boolean>(false);
  public isAboutModalOpen = signal<boolean>(false);

  // Toast notification
  public toastMessage = signal<string | null>(null);
  private toastTimeout: any = null;

  // Contact form model
  public contactForm = {
    name: '',
    email: '',
    biome: 'Plains Biome',
    message: ''
  };
  public contactSubmitted = signal<boolean>(false);

  // Pagination dots in UI components demo
  public activeDotIndex = signal<number>(0);

  // Active tab in projects modal or filter
  public selectedFilter = signal<string>('All');
  public filters = ['All', 'Architecture', 'Survival', 'Landscape', 'Nether'];

  public filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    const all = this.projects();
    if (filter === 'All') return all;
    return all.filter(p => p.tags.includes(filter) || p.biome.includes(filter));
  });

  // Sound toggle helper
  public toggleSound(): void {
    const enabled = this.sound.toggleSound();
    this.showToast(enabled ? 'Sound FX Enabled 🔊' : 'Sound FX Muted 🔇');
  }

  // Navigation click
  public navigateTo(sectionId: string): void {
    this.sound.playClick();
    this.activeNav.set(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Carousel navigation
  public nextProject(): void {
    this.sound.playClick();
    const count = this.projects().length;
    this.activeProjectIndex.update(idx => (idx + 1) % count);
    this.activeDotIndex.set(this.activeProjectIndex());
  }

  public prevProject(): void {
    this.sound.playClick();
    const count = this.projects().length;
    this.activeProjectIndex.update(idx => (idx - 1 + count) % count);
    this.activeDotIndex.set(this.activeProjectIndex());
  }

  public setProjectIndex(idx: number): void {
    this.sound.playClick();
    this.activeProjectIndex.set(idx);
    this.activeDotIndex.set(idx);
  }

  // Open modals
  public openProject(project: Project): void {
    this.sound.playPop();
    this.selectedProject.set(project);
  }

  public closeProjectModal(): void {
    this.sound.playClick();
    this.selectedProject.set(null);
  }

  public openReel(): void {
    this.sound.playSuccess();
    this.isReelOpen.set(true);
  }

  public closeReel(): void {
    this.sound.playClick();
    this.isReelOpen.set(false);
  }

  public openContact(): void {
    this.sound.playPop();
    this.isContactOpen.set(true);
    this.contactSubmitted.set(false);
  }

  public closeContact(): void {
    this.sound.playClick();
    this.isContactOpen.set(false);
  }

  public openAboutModal(): void {
    this.sound.playPop();
    this.isAboutModalOpen.set(true);
  }

  public closeAboutModal(): void {
    this.sound.playClick();
    this.isAboutModalOpen.set(false);
  }

  public submitContact(): void {
    this.sound.playSuccess();
    this.contactSubmitted.set(true);
    this.showToast('Message sent to builder! 🛠️');
    setTimeout(() => {
      this.closeContact();
      this.contactForm = { name: '', email: '', biome: 'Plains Biome', message: '' };
      this.contactSubmitted.set(false);
    }, 2000);
  }

  // Copy Color to clipboard
  public copyColor(color: ColorSwatch): void {
    this.sound.playPop();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(color.hex);
    }
    this.colorSwatches.update(swatches =>
      swatches.map(s => (s.hex === color.hex ? { ...s, copied: true } : { ...s, copied: false }))
    );
    this.showToast(`Copied ${color.name} (${color.hex})!`);

    setTimeout(() => {
      this.colorSwatches.update(swatches =>
        swatches.map(s => ({ ...s, copied: false }))
      );
    }, 2200);
  }

  // Toast Helper
  public showToast(msg: string): void {
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastMessage.set(msg);
    this.toastTimeout = setTimeout(() => {
      this.toastMessage.set(null);
    }, 3000);
  }

  @HostListener('document:keydown.escape')
  public onEsc(): void {
    if (this.selectedProject()) this.closeProjectModal();
    if (this.isReelOpen()) this.closeReel();
    if (this.isContactOpen()) this.closeContact();
    if (this.isAboutModalOpen()) this.closeAboutModal();
  }
}
