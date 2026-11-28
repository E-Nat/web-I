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
import {
  PortfolioService,
  MinecraftCharacter,
  MinecraftBiome,
  MinecraftMob,
  MinecraftBlock,
  MinecraftAdventure
} from './services/portfolio.service';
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

  // Environmental Theme: 'dark' (Deep Forest / Nether Night) vs 'light' (Daylight Meadow)
  public currentTheme = signal<'dark' | 'light'>('dark');

  // Navigation tracking
  public activeSection = signal<string>('world');
  public isMobileMenuOpen = signal<boolean>(false);
  public isScrolled = signal<boolean>(false);

  // 1. Characters Showcase State
  public selectedCharacter = signal<MinecraftCharacter | null>(null);

  // 2. Biomes Explorer Filter & Modal
  public biomeCategories = ['All Biomes', 'Overworld', 'Nether'];
  public selectedBiomeFilter = signal<string>('All Biomes');
  public activeModalBiome = signal<MinecraftBiome | null>(null);

  // 3. Creatures Bestiary Filter
  public mobCategories = ['All Mobs', 'Hostile', 'Neutral', 'Passive', 'Guardian'];
  public selectedMobFilter = signal<string>('All Mobs');
  public inspectedMob = signal<MinecraftMob | null>(null);

  // 4. Iconic Blocks Compendium
  public selectedBlock = signal<MinecraftBlock | null>(null);

  // 5. Adventures Modal
  public activeModalAdventure = signal<MinecraftAdventure | null>(null);

  // Toast notification
  public toastMessage = signal<string | null>(null);
  private toastTimer: any = null;

  // Expedition Dispatch Transmission Form model
  public expeditionModel = {
    adventurerName: '',
    channel: '',
    biome: 'Plains Biome',
    scale: 'Standard World Exploration',
    brief: ''
  };
  public expeditionSending = signal<boolean>(false);
  public expeditionSent = signal<boolean>(false);

  // Computed Biome List
  public filteredBiomes = computed(() => {
    const filter = this.selectedBiomeFilter();
    const list = this.portfolio.biomes();
    if (filter === 'All Biomes') return list;
    return list.filter(b => b.dimension === filter);
  });

  // Computed Creatures List
  public filteredCreatures = computed(() => {
    const filter = this.selectedMobFilter();
    const list = this.portfolio.creatures();
    if (filter === 'All Mobs') return list;
    return list.filter(m => m.category === filter);
  });

  ngOnInit(): void {
    // Set initial character and block selection
    this.selectedCharacter.set(this.portfolio.characters()[0]);
    this.selectedBlock.set(this.portfolio.blocks()[0]);
    this.inspectedMob.set(this.portfolio.creatures()[0]);

    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('nexora_universe_theme') as 'dark' | 'light' | null;
      if (savedTheme) {
        this.setTheme(savedTheme);
      } else {
        this.setTheme('dark');
      }
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupScrollObserver();
    }
  }

  // Scroll reveal observer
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

  // Theme Toggle: Deep Forest Night vs Daylight Meadow
  public toggleTheme(): void {
    this.sound.playClick();
    const next = this.currentTheme() === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
    this.showToast(next === 'dark' ? 'Deep Forest Realm 🌲' : 'Daylight Meadow Realm ☀️');
  }

  private setTheme(theme: 'dark' | 'light'): void {
    this.currentTheme.set(theme);
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('nexora_universe_theme', theme);
    }
  }

  // Smooth scroll navigation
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

  // Mobile drawer toggle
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
    this.showToast(enabled ? 'Minecraft Audio FX Enabled 🔊' : 'Audio FX Muted 🔇');
  }

  // Character selection
  public selectCharacter(char: MinecraftCharacter): void {
    this.sound.playPop();
    this.selectedCharacter.set(char);
    if (char.id === 'creeper') {
      this.sound.playExplode();
    } else if (char.id === 'enderman') {
      this.sound.playTeleport();
    }
  }

  // Biome inspection modal
  public openBiomeModal(biome: MinecraftBiome): void {
    this.sound.playPop();
    this.activeModalBiome.set(biome);
    this.lockBodyScroll();
  }

  public closeBiomeModal(): void {
    this.sound.playClick();
    this.activeModalBiome.set(null);
    this.unlockBodyScroll();
  }

  // Adventure inspection modal
  public openAdventureModal(adv: MinecraftAdventure): void {
    this.sound.playPop();
    this.activeModalAdventure.set(adv);
    this.lockBodyScroll();
  }

  public closeAdventureModal(): void {
    this.sound.playClick();
    this.activeModalAdventure.set(null);
    this.unlockBodyScroll();
  }

  // Mob selection
  public inspectMob(mob: MinecraftMob): void {
    this.sound.playPop();
    this.inspectedMob.set(mob);
    if (mob.category === 'Hostile') {
      this.sound.playExplode();
    } else if (mob.category === 'Neutral') {
      this.sound.playTeleport();
    }
    this.showToast(`Encountered ${mob.name}! ${mob.specialAbility}`);
  }

  // Block selection
  public selectBlock(block: MinecraftBlock): void {
    this.sound.playBlockPlace();
    this.selectedBlock.set(block);
    this.showToast(`Inspecting ${block.name} (Hardness: ${block.hardness}) 🧱`);
  }

  // Creeper playful trigger
  public triggerCreeperSwell(): void {
    this.sound.playExplode();
    this.showToast('Creeper primed: Ssssss... BOOM! 💥');
  }

  // Expedition Dispatch Transmission Submission
  public submitExpedition(): void {
    if (!this.expeditionModel.adventurerName || !this.expeditionModel.channel || !this.expeditionModel.brief) {
      this.showToast('Please provide your Adventurer Name, Communication Channel, and Quest Brief.');
      return;
    }

    this.sound.playSuccess();
    this.expeditionSending.set(true);

    setTimeout(() => {
      this.expeditionSending.set(false);
      this.expeditionSent.set(true);
      this.showToast('Expedition brief transmitted to NEXORA Spawn Station! ⚔️');

      setTimeout(() => {
        this.expeditionModel = {
          adventurerName: '',
          channel: '',
          biome: 'Plains Biome',
          scale: 'Standard World Exploration',
          brief: ''
        };
        this.expeditionSent.set(false);
      }, 4000);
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
      const sections = ['world', 'characters', 'biomes', 'creatures', 'blocks', 'adventures'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 260 && rect.bottom >= 160) {
            this.activeSection.set(id);
            break;
          }
        }
      }
    }
  }

  @HostListener('document:keydown.escape')
  public onEsc(): void {
    if (this.activeModalBiome()) this.closeBiomeModal();
    if (this.activeModalAdventure()) this.closeAdventureModal();
    if (this.isMobileMenuOpen()) {
      this.isMobileMenuOpen.set(false);
      this.unlockBodyScroll();
    }
  }
}
