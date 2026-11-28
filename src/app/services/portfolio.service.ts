import { Injectable, signal } from '@angular/core';

export interface Project {
  id: string;
  title: string;
  biome: string;
  subtitle: string;
  description: string;
  blocksUsed: string;
  completionTime: string;
  image: string;
  tags: string[];
  featured: boolean;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  copied: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  public projects = signal<Project[]>([
    {
      id: 'windmill-haven',
      title: 'Windmill Haven',
      biome: 'Plains Biome',
      subtitle: 'Rustic Agriculture & Eco Milling',
      description: 'An authentic medieval agricultural windmill set within golden wheat plains, featuring working redstone rotational gearboxes, automated wheat harvesting, and rustic stone brick foundations.',
      blocksUsed: '14,280 Blocks',
      completionTime: '18 Days',
      image: '/assets/images/project-windmill.jpg',
      tags: ['Architecture', 'Survival', 'Redstone'],
      featured: true
    },
    {
      id: 'frostpeak-fortress',
      title: 'Frostpeak Fortress',
      biome: 'Snowy Slopes Biome',
      subtitle: 'Mountain Citadel & Glacial Observatory',
      description: 'Perched atop jagged glacial spires, Frostpeak Fortress combines blue ice fortifications, warm pine log interior halls, and an astronomical telescope dome looking into the starry Minecraft sky.',
      blocksUsed: '28,500 Blocks',
      completionTime: '32 Days',
      image: '/assets/images/project-snow.jpg',
      tags: ['Castle', 'Alpine', 'Survival'],
      featured: true
    },
    {
      id: 'cherry-grove',
      title: 'Sakura Grove Sanctuary',
      biome: 'Cherry Grove Biome',
      subtitle: 'Tranquil Lakeside Pavilion & Bridges',
      description: 'A serene Zen pagoda compound surrounded by flowering pink cherry blossom trees, cascading petals, reflective koi ponds, and stone torii lanterns.',
      blocksUsed: '19,740 Blocks',
      completionTime: '24 Days',
      image: '/assets/images/project-cherry.jpg',
      tags: ['Landscape', 'Oriental', 'Flora'],
      featured: true
    },
    {
      id: 'nether-sanctuary',
      title: 'Nether Forge Sanctuary',
      biome: 'Basalt Deltas Biome',
      subtitle: 'Underworld Foundry & Molten Waterfalls',
      description: 'Built right into the volcanic chasm of the Nether, this fortress features blackstone arches, glowing magma rivers, ancient debris smelting chambers, and protective soul fire beacons.',
      blocksUsed: '36,100 Blocks',
      completionTime: '45 Days',
      image: '/assets/images/project-nether.jpg',
      tags: ['Nether', 'Blackstone', 'Complex'],
      featured: true
    }
  ]);

  public colorSwatches = signal<ColorSwatch[]>([
    { name: 'Grass Green', hex: '#6BAF5D', role: 'Primary Accent & Actions', copied: false },
    { name: 'Oak Bark', hex: '#B57A4E', role: 'Warm Secondary & Terrain', copied: false },
    { name: 'Sand Cream', hex: '#F5E6D3', role: 'Neutral Highlight & Badges', copied: false },
    { name: 'Sky Blue', hex: '#A7D8FF', role: 'Atmospheric Tint & Daylight', copied: false },
    { name: 'Snow Light', hex: '#F9FAFB', role: 'Clean Background & Whitespace', copied: false }
  ]);
}
