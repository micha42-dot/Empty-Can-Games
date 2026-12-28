export const STUDIO_URL = 'https://emptycangames.itch.io/';

export interface GameMedia {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface GameSpec {
  label: string;
  value: string;
}

export interface GameProject {
  id: string;
  index: string;
  title: string;
  status: string;
  genre: string;
  platforms: string;
  shortLine: string;
  description: string;
  itchUrl: string;
  specs: GameSpec[];
  media: GameMedia[];
}

export const GAMES: GameProject[] = [
  {
    id: 'ultralev-3d',
    index: '01',
    title: 'UltraLev 3D',
    status: 'Released',
    genre: 'Anti-Gravity Racer',
    platforms: 'Windows, Steam Deck',
    shortLine:
      '16 tracks, 18 racers, and the sharp-edged charm of early PlayStation racers.',
    description:
      'Built as a technical experiment in Godot in the spirit of WipEout and Screamer. Wobbly textures, direct arcade physics, sprawling harbors, Skyline Circuit, and an O’Neill cylinder called Orbital Eden — developed with AI tools assisting on code, textures, and audio.',
    itchUrl: 'https://emptycangames.itch.io/ultralev-3d',
    specs: [
      { label: 'Status', value: 'Released' },
      { label: 'Genre', value: 'Anti-Gravity Racer' },
      { label: 'Platforms', value: 'Windows / Steam Deck' },
      { label: 'Engine', value: 'Godot Engine' },
      { label: 'Scope', value: '16 tracks · 18 racers' },
    ],
    media: [
      {
        id: 'title-banner',
        label: 'Cover',
        src: './assets/aistudio/UltraLev_3D_e391f6ae.jpg',
        alt: 'UltraLev 3D title banner featuring the logo and racing action',
        caption: 'Title & Key Art',
      },
      {
        id: 'orbital',
        label: 'Orbital Eden',
        src: './assets/aistudio/02-Orbital-Eden_1ce0d359.jpg',
        alt: 'In-game view inside the O’Neill cylinder space habitat track with racing HUD',
        caption: 'Orbital Eden — Space Habitat Track',
      },
      {
        id: 'countryside',
        label: 'Countryside',
        src: './assets/aistudio/UltraLev_3D_2_f008f98f.jpg',
        alt: 'In-game racing action past vibrant sunflower fields and track map HUD',
        caption: 'Countryside Circuit & Tachometer HUD',
      },
    ],
  },
  {
    id: 'neon-brrr3ak',
    index: '02',
    title: 'Neon BRRR3AK',
    status: 'Released',
    genre: 'Breakout / Arcade',
    platforms: 'Game Boy Color (ROM)',
    shortLine:
      'Stripped-back cyberpunk Breakout for emulators and original 8-bit hardware.',
    description:
      'A compact brick-breaker built inside the tight limits of the Game Boy Color. Made as a focused, AI-assisted coding experiment aimed at crisp, no-nonsense arcade feel.',
    itchUrl: STUDIO_URL,
    specs: [
      { label: 'Status', value: 'Released' },
      { label: 'Genre', value: 'Arcade Breakout' },
      { label: 'Platform', value: 'Game Boy Color' },
      { label: 'Format', value: 'Homebrew ROM' },
      { label: 'Play on', value: 'Emulator & Hardware' },
    ],
    media: [
      {
        id: 'gameplay',
        label: 'Gameplay',
        src: './assets/aistudio/neon_break.jpg',
        alt: 'Neon BRRR3AK authentic 8-bit pixel art gameplay screenshot showing colorful brick rows and score HUD',
        caption: 'LV 01 — 8-bit Pixel Gameplay & HUD',
      },
    ],
  },
  {
    id: 'enillium-gods-chaos',
    index: '03',
    title: 'Enillium: Gods & Chaos',
    status: 'In Development',
    genre: 'God Game / Strategy',
    platforms: 'PC / Upcoming',
    shortLine:
      'A divine strategy and god game shaped by ancient Utah rock carvings and petroglyphs.',
    description:
      'Enillium: Gods & Chaos is an upcoming divine strategy game infused with the mysterious imagery and petroglyph aesthetics of ancient Indigenous rock carvings from Utah, USA. Shape canyons, summon spirits, and guide civilizations under watchful divine hands.',
    itchUrl: STUDIO_URL,
    specs: [
      { label: 'Status', value: 'In Development' },
      { label: 'Genre', value: 'God Game / Strategy' },
      { label: 'Aesthetic', value: 'Utah Indigenous Rock Carvings & Petroglyphs' },
    ],
    media: [
      {
        id: 'village',
        label: 'Village',
        src: './assets/aistudio/1_96934257.jpg',
        alt: 'Enillium village overview featuring central totem pole, thatched huts, and tribal UI',
        caption: 'Village Center & Totem Pole',
      },
      {
        id: 'shaman',
        label: 'Shaman',
        src: './assets/aistudio/4_2f7da485.jpg',
        alt: 'In-game view showing villagers, shaman, and divine hand control HUD',
        caption: 'Shaman & Tribal Management UI',
      },
      {
        id: 'island',
        label: 'Island & Sun',
        src: './assets/aistudio/4__27bebb98.jpg',
        alt: 'Aerial island view casting a Second Sun miracle spell over the settlement',
        caption: 'Island Overview — Second Sun Miracle',
      },
      {
        id: 'magic',
        label: 'Spells',
        src: './assets/aistudio/2_9bc4b917.jpg',
        alt: 'Campfire and harvest view with magic spell interface including Eclipse and Terror',
        caption: 'Magic Spells & Settlement Life',
      },
    ],
  },
];
