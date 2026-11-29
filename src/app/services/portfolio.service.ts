import { Injectable, signal } from '@angular/core';

export interface MinecraftCharacter {
  id: string;
  name: string;
  title: string;
  role: string;
  health: number; // in HP (e.g. 20 = 10 hearts)
  attack: string;
  spawnBiome: string;
  quote: string;
  lore: string;
  traits: string[];
  icon: string;
}

export interface MinecraftBiome {
  id: string;
  name: string;
  dimension: 'Overworld' | 'Nether' | 'The End';
  climate: string;
  temperature: string;
  image: string;
  description: string;
  keyBlocks: string[];
  dangerLevel: 'Peaceful' | 'Moderate' | 'Hostile' | 'Extreme';
  ambientFeature: string;
}

export interface MinecraftMob {
  id: string;
  name: string;
  category: 'Hostile' | 'Neutral' | 'Passive' | 'Guardian';
  health: number;
  attackPower: string;
  dimension: string;
  dropItems: string[];
  specialAbility: string;
  description: string;
  icon: string;
}

export interface MinecraftBlock {
  id: string;
  name: string;
  category: 'Terrain' | 'Redstone' | 'Ore' | 'Utility' | 'Volcanic';
  hardness: string;
  blastResistance: string;
  preferredTool: string;
  renewable: boolean;
  color: string;
  lore: string;
  usage: string;
}

export interface MinecraftAdventure {
  id: string;
  title: string;
  biome: string;
  scale: string;
  description: string;
  image: string;
  features: string[];
  difficulty: 'Novice' | 'Adventurer' | 'Master Builder';
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  // Brand Metadata
  public studioInfo = {
    name: 'NEXORA VISIONARY',
    universe: 'THE LIVING MINECRAFT UNIVERSE',
    tagline: 'Immersive Voxel Worlds, Iconic Characters & Living Biomes',
    location: 'Overworld Spawn Point // X: 128 Y: 64 Z: -256',
    email: 'soknyenat1@gmail.com',
    github: 'https://github.com/E-Nat/web-I',
    linkedin: 'https://www.linkedin.com/in/sokny-enat-293307377/',
    telegram: 'https://t.me/e_nat13',
    status: 'REALM_ENGINE // 60 FPS VOXEL COMPUTE // ACTIVE',
    manifesto:
      'We celebrate the boundless creativity of Minecraft: an infinite sandbox of procedural terrain, kinetic redstone logic, unforgettable characters, and atmospheric biomes brought to life in real-time WebGL.'
  };

  // 1. Minecraft Characters Showcase
  public characters = signal<MinecraftCharacter[]>([
    {
      id: 'creeper',
      name: 'The Creeper',
      title: 'Silent Infiltrator',
      role: 'Hostile Explosive Entity',
      health: 20,
      attack: 'Up to 49 (Point Blank Explosion)',
      spawnBiome: 'Overworld Surface (Light Level 0)',
      quote: 'Thatssss a very nice world you have there...',
      lore: 'Born from a legendary coding glitch, the Creeper has become the undisputed icon of Minecraft. Moving in complete stealth until reaching striking distance, it swells and detonates with catastrophic creative energy.',
      traits: ['Silent Footsteps', '1.5s Fuse Timer', 'Cat Phobia', 'Charged by Lightning'],
      icon: '💥'
    },
    {
      id: 'steve',
      name: 'Steve',
      title: 'The Master Architect',
      role: 'Player Hero & Miner',
      health: 20,
      attack: 'Tool Dependent (Up to 11 with Netherite Axe)',
      spawnBiome: 'Overworld Spawn Point',
      quote: 'Punch a tree, conquer the Ender Dragon.',
      lore: 'The original pioneer of Minecraft. Capable of carrying millions of kilograms of gold blocks in his pockets, Steve mines deep underground, constructs towering castles, and tames wild wolves across infinite biomes.',
      traits: ['Infinite Crafting Genius', 'Superhuman Inventory', 'Diamond Armor Mastery', 'Elytra Aviator'],
      icon: '⛏️'
    },
    {
      id: 'alex',
      name: 'Alex',
      title: 'The Fearless Explorer',
      role: 'Survivalist & Navigator',
      health: 20,
      attack: 'Bow & Crossbow Specialist',
      spawnBiome: 'Wilderness & Forests',
      quote: 'Beyond the horizon lies the next great biome.',
      lore: 'Quick, agile, and armed with unmatched wilderness survival instincts, Alex navigates treacherous snowy peaks and scorching desert temples with ease, forging paths where none existed before.',
      traits: ['Long-Range Archery', 'Ocean Explorer', 'Brewing Alchemist', 'Survivalist Agility'],
      icon: '🏹'
    },
    {
      id: 'enderman',
      name: 'Enderman',
      title: 'The Void Walker',
      role: 'Neutral Dimension Teleporter',
      health: 40,
      attack: '10.5 (Hard Difficulty)',
      spawnBiome: 'The End, Overworld, Nether',
      quote: 'Vooo-ooop... (Static void frequencies)',
      lore: 'Towering at three blocks tall, this shadowy entity drifts between dimensions. It remains neutral until looked in the eye, upon which it unleashes ferocious screeching and instant dimensional teleportation.',
      traits: ['Instant Teleportation', 'Block Relocation', 'Water Vulnerability', 'Ender Pearl Carrier'],
      icon: '👁️'
    },
    {
      id: 'wolf',
      name: 'Tamed Wolf',
      title: 'The Faithful Companion',
      role: 'Loyal Overworld Guardian',
      health: 40,
      attack: '6 (Bite Attack)',
      spawnBiome: 'Taiga & Forest Biomes',
      quote: 'Woof! (Tail wagging happily)',
      lore: 'Tamed with a handful of bones, this loyal companion will follow the builder to the ends of the earth, courageously leaping to defend its companion from skeletons, zombies, and dangerous wilderness mobs.',
      traits: ['Fierce Loyalty', 'Pack Mentality', 'Skeleton Hunter', 'Tail Health Indicator'],
      icon: '🐺'
    }
  ]);

  // 2. Minecraft Biomes Showcase
  public biomes = signal<MinecraftBiome[]>([
    {
      id: 'plains-biome',
      name: 'Plains Biome',
      dimension: 'Overworld',
      climate: 'Temperate & Sunny',
      temperature: '0.8 // Mild Daylight',
      image: 'assets/images/project-windmill.jpg',
      description:
        'Expansive rolling grasslands filled with golden wheat, grazing livestock, kinetic redstone windmills, and vibrant wildflower patches. The classic heartland of Minecraft creation.',
      keyBlocks: ['Grass Block', 'Oak Wood', 'Hay Bale', 'Sunflowers'],
      dangerLevel: 'Peaceful',
      ambientFeature: 'Gentle prairie winds, buzzing bees, and kinetic redstone grain mills.'
    },
    {
      id: 'snowy-slopes',
      name: 'Snowy Slopes & Glacial Peaks',
      dimension: 'Overworld',
      climate: 'Sub-Zero Alpine',
      temperature: '-0.5 // Freezing Frost',
      image: 'assets/images/project-snow.jpg',
      description:
        'Towering snow-draped mountain spires touching the clouds, treacherous powder snow traps, ancient glacial citadels, and compressed blue ice formations under northern lights.',
      keyBlocks: ['Packed Ice', 'Blue Ice', 'Powder Snow', 'Spruce Wood'],
      dangerLevel: 'Moderate',
      ambientFeature: 'Crisp howling blizzards and high-altitude starfields.'
    },
    {
      id: 'cherry-grove',
      name: 'Cherry Grove Basin',
      dimension: 'Overworld',
      climate: 'Floral Spring',
      temperature: '0.7 // Warm Blossom',
      image: 'assets/images/project-cherry.jpg',
      description:
        'Enchanting mountain groves blanketed in pastel pink sakura leaves, carpeted with pink petals, and featuring crystal-clear spring lakes reflecting the fluffy voxel clouds above.',
      keyBlocks: ['Cherry Leaves', 'Cherry Wood', 'Pink Petals', 'Bee Nest'],
      dangerLevel: 'Peaceful',
      ambientFeature: 'Continuous drifting sakura petals and calming water caustics.'
    },
    {
      id: 'nether-wastes',
      name: 'Nether Wastes & Basalt Deltas',
      dimension: 'Nether',
      climate: 'Volcanic Hellscape',
      temperature: '2.0 // Extreme Magma',
      image: 'assets/images/project-nether.jpg',
      description:
        'A subterranean dimension of roaring lava oceans, jagged blackstone fortress spires, glowing glowstone clusters, and ancient debris hidden within fiery bedrock foundations.',
      keyBlocks: ['Netherrack', 'Blackstone', 'Ancient Debris', 'Lava / Magma'],
      dangerLevel: 'Extreme',
      ambientFeature: 'Roaring magma cascades, ghast screeches, and volcanic ash.'
    }
  ]);

  // 3. Creatures & Mobs Bestiary
  public creatures = signal<MinecraftMob[]>([
    {
      id: 'mob-creeper',
      name: 'Creeper',
      category: 'Hostile',
      health: 20,
      attackPower: '49 (Explosion)',
      dimension: 'Overworld',
      dropItems: ['Gunpowder', 'Music Discs (if shot by Skeleton)'],
      specialAbility: 'Silent approach followed by high-explosive detonation.',
      description: 'The green terror of Minecraft. Sneaks without footstep audio, primes in 1.5 seconds, and leaves massive craters.',
      icon: '💥'
    },
    {
      id: 'mob-enderman',
      name: 'Enderman',
      category: 'Neutral',
      health: 40,
      attackPower: '10.5 (Melee)',
      dimension: 'Overworld / End',
      dropItems: ['Ender Pearl', 'Carried Block'],
      specialAbility: 'Dimensional teleportation, block theft, and projectile dodging.',
      description: 'Tall void entities who quietly pick up world blocks until an adventurer makes direct crosshair eye contact.',
      icon: '👁️'
    },
    {
      id: 'mob-iron-golem',
      name: 'Iron Golem',
      category: 'Guardian',
      health: 100,
      attackPower: '21.5 (Mega Smash)',
      dimension: 'Overworld Villages',
      dropItems: ['Iron Ingots', 'Poppies'],
      specialAbility: 'Hurls hostile mobs high into the air with devastating punches.',
      description: 'Colossal iron construct forged from 4 iron blocks and a carved pumpkin to protect innocent villagers.',
      icon: '🛡️'
    },
    {
      id: 'mob-glow-squid',
      name: 'Glow Squid',
      category: 'Passive',
      health: 10,
      attackPower: '0 (Harmless)',
      dimension: 'Deep Ocean & Underwater Caves',
      dropItems: ['Glow Ink Sac'],
      specialAbility: 'Emits mesmerizing pulsing turquoise luminescence in dark waters.',
      description: 'Luminous underwater cephalopod illuminating subterranean flooded ravines with radiant underwater light.',
      icon: '🦑'
    },
    {
      id: 'mob-blaze',
      name: 'Blaze',
      category: 'Hostile',
      health: 20,
      attackPower: '6 + Burning Fire Effect',
      dimension: 'Nether Fortresses',
      dropItems: ['Blaze Rod'],
      specialAbility: 'Levitates and unleashes triple fireball bursts.',
      description: 'Floating entity composed of spinning yellow rods and smoke guarding dark Nether fortresses.',
      icon: '🔥'
    },
    {
      id: 'mob-allay',
      name: 'Allay',
      category: 'Passive',
      health: 20,
      attackPower: '0 (Friendly Helper)',
      dimension: 'Woodland Mansions & Outposts',
      dropItems: ['Held Item'],
      specialAbility: 'Gathers matching items from the ground and dances to jukebox music.',
      description: 'Ethereal blue fairy sprite that joyfully bonds with the player and helps collect scattered voxel items.',
      icon: '✨'
    }
  ]);

  // 4. Iconic Minecraft Blocks
  public blocks = signal<MinecraftBlock[]>([
    {
      id: 'grass-block',
      name: 'Grass Block',
      category: 'Terrain',
      hardness: '0.6',
      blastResistance: '0.6',
      preferredTool: 'Shovel (Silk Touch for Grass)',
      renewable: true,
      color: '#65B82E',
      lore: 'The definitive symbol of Minecraft. Covers the Overworld with lush foliage, supports plant growth, and reacts to biome temperature palettes.',
      usage: 'Landscaping, mob spawning, agriculture, and base foundation.'
    },
    {
      id: 'tnt-block',
      name: 'TNT Block',
      category: 'Redstone',
      hardness: '0.0',
      blastResistance: '0.0',
      preferredTool: 'Instant Break / Shears',
      renewable: true,
      color: '#E53E3E',
      lore: 'Crafted from gunpowder and sand, this volatile red block releases instantaneous kinetic blast energy when powered by redstone or flint & steel.',
      usage: 'Terraforming, mining excavations, cannonry, and defensive traps.'
    },
    {
      id: 'diamond-ore',
      name: 'Deepslate Diamond Ore',
      category: 'Ore',
      hardness: '4.5',
      blastResistance: '3.0',
      preferredTool: 'Iron Pickaxe or higher',
      renewable: false,
      color: '#A7D8FF',
      lore: 'Crystalline carbon compressed beneath negative Y-levels. Forges legendary unbreakable tools, weapons, armor, and enchantment tables.',
      usage: 'Tier-4 tools, high-defense armor, and jukebox crafting.'
    },
    {
      id: 'redstone-block',
      name: 'Block of Redstone',
      category: 'Redstone',
      hardness: '5.0',
      blastResistance: '6.0',
      preferredTool: 'Iron Pickaxe',
      renewable: true,
      color: '#E53E3E',
      lore: 'Concentrated redstone dust compacted into solid form. Emits a permanent signal strength of 15, powering adjacent mechanisms endlessly.',
      usage: 'Permanent kinetic power source, piston engines, and flying machines.'
    },
    {
      id: 'obsidian-block',
      name: 'Obsidian Block',
      category: 'Volcanic',
      hardness: '50.0',
      blastResistance: '1,200.0',
      preferredTool: 'Diamond or Netherite Pickaxe',
      renewable: true,
      color: '#1A0E2A',
      lore: 'Created when running water collides with a lava source block. Nearly impervious to explosions and used to construct gateways to the Nether.',
      usage: 'Nether Portal frames, blast bunkers, and enchanting tables.'
    },
    {
      id: 'crafting-table',
      name: 'Crafting Table',
      category: 'Utility',
      hardness: '2.5',
      blastResistance: '2.5',
      preferredTool: 'Axe',
      renewable: true,
      color: '#B57A4E',
      lore: 'The gateway to all creation. Expands the builder’s 2×2 inventory craft into a 3×3 matrix, allowing the synthesis of thousands of items.',
      usage: 'Essential crafting of all complex Minecraft tools and machinery.'
    }
  ]);

  // 5. Adventures & Mega Expeditions
  public adventures = signal<MinecraftAdventure[]>([
    {
      id: 'overworld-citadel',
      title: 'Citadel of the Aetheric Overworld',
      biome: 'Plains & Mountain Cliffs',
      scale: '14,200 Blocks Placed',
      description:
        'A sprawling cliffside medieval citadel overlooking cascading waterfalls and vast pine valleys, featuring working redstone portcullises and automated crop harvesters.',
      image: 'assets/images/hero-landscape.jpg',
      features: ['60 FPS WebGL Simulation', 'Working Redstone Gateways', 'Panoramic Mountain Viewports'],
      difficulty: 'Master Builder'
    },
    {
      id: 'frostpeak-observatory',
      title: 'Frostpeak Glacial Observatory',
      biome: 'Snowy Slopes Biome',
      scale: '28,500 Blocks Placed',
      description:
        'A high-altitude celestial observatory carved directly into blue ice peaks, equipped with astronomical telescopes, warm indoor fireplaces, and wool pathways.',
      image: 'assets/images/project-snow.jpg',
      features: ['Blue Ice Refraction', 'Powder Snow Hazard Walkways', 'Sub-Zero Astronomical LOD'],
      difficulty: 'Adventurer'
    },
    {
      id: 'molten-nether-forge',
      title: 'The Molten Nether Forge',
      biome: 'Nether Basalt Deltas',
      scale: '36,100 Blocks Placed',
      description:
        'A massive industrial smelting complex suspended directly over oceans of lava, harvesting ancient debris with flying slimeblock quarries and magma conduits.',
      image: 'assets/images/project-nether.jpg',
      features: ['Ancient Debris Smelters', 'Magma Fluid Simulation', 'Blast-Proof Obsidian Vaults'],
      difficulty: 'Master Builder'
    }
  ]);
}
