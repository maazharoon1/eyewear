import { CollectionName } from '../types';

export interface CollectionData {
  id: CollectionName;
  name: string;
  tagline: string;
  description: string;
  story: string;
  heroImage: string;
  secondaryImage: string;
  palette: string[];
  productIds: string[];
}

export const COLLECTIONS: CollectionData[] = [
  {
    id: 'signature',
    name: 'THE SIGNATURE EDIT',
    tagline: 'The Definitive Expression of Modern Eyewear',
    description: 'Our most celebrated silhouettes, defined by architectural balance, bespoke Italian acetate, and timeless poise.',
    story: 'The Signature Edit represents the core philosophy of VÉRANO. Each silhouette is tested across hundreds of facial geometries to achieve a rare equilibrium between striking structural design and effortless day-to-day wearability.',
    heroImage: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=85',
    palette: ['#111111', '#5C3A21', '#E8E5DF', '#C5A880'],
    productIds: ['vera-01', 'noir-02', 'atlas-04', 'roma-11', 'frame-16', 'lyra-23', 'solis-28']
  },
  {
    id: 'essential',
    name: 'THE ESSENTIALS',
    tagline: 'Everyday Frames Designed for Effortless Style',
    description: 'Versatile, lightweight designs crafted for all-day clarity, comfort, and timeless sophistication.',
    story: 'Engineered for seamless transition from morning focus to evening leisure. The Essentials collection celebrates refined proportion, keyhole bridges, and feather-balanced mass distribution.',
    heroImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
    palette: ['#1A1918', '#7A4A27', '#C8C6C1', '#8E8474'],
    productIds: ['nova-05', 'arden-09', 'sienna-12', 'frame-14', 'frame-20', 'zephyr-24']
  },
  {
    id: 'nocturne',
    name: 'NOCTURNE',
    tagline: 'Dark, Bold Sunglasses with Sculptural Presence',
    description: 'Uncompromising volume, deep obsidian tints, and beveled geometry designed for cinematic shade.',
    story: 'Nocturne emerges from the drama of low light and high contrast. Featuring 8mm to 10mm slab acetate carved with architectural chamfers, paired with premium dark smoke Zeiss lenses for complete solar protection.',
    heroImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1200&q=85',
    palette: ['#0A0A0A', '#1F1F1F', '#3E2A1C', '#9E7D53'],
    productIds: ['noir-02', 'vela-08', 'dusk-26', 'orion-10']
  },
  {
    id: 'lumiere',
    name: 'LUMIÈRE',
    tagline: 'Lightweight, Minimal Optical Frames',
    description: 'Ethereal Japanese beta-titanium and crystal translucent acetates that float on the face.',
    story: 'Lumière is an exercise in optical subtraction. By stripping every unnecessary gram and relying on the tensile strength of Japanese Grade-A Beta-Titanium, these frames offer pure visual poise with zero distraction.',
    heroImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85',
    palette: ['#C5A880', '#E2D5BE', '#D0D0D0', '#E5E2DC'],
    productIds: ['lune-03', 'elise-07', 'frame-18', 'aura-22', 'metis-25']
  },
  {
    id: 'archive',
    name: 'ARCHIVE',
    tagline: 'Distinctive Limited-Edition Silhouettes',
    description: 'Rare numbered production runs featuring experimental bevel cuts, filigree cores, and hand-cast hardware.',
    story: 'The Archive is our experimental laboratory. Produced in small numbered editions of 500 pieces or fewer, each frame pushes the boundaries of acetate carving, hand-tumbled finishes, and vintage collector aesthetics.',
    heroImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1200&q=85',
    palette: ['#C68B45', '#3B291A', '#0A0A0A', '#BFA15F'],
    productIds: ['sol-06', 'orion-10', 'kairo-21', 'cygnus-27']
  }
];
