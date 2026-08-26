import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // 1. VERA 01 - Optical
  {
    id: 'vera-01',
    name: 'VERA 01',
    category: 'optical',
    frameShape: 'round',
    frameColor: 'black',
    collection: 'signature',
    price: 185,
    rating: 4.9,
    reviewCount: 142,
    sku: 'VRN-OPT-01-BLK',
    subtitle: 'Modern Optical Frame',
    description: 'An architectural silhouette with softly rounded edges, designed for effortless everyday wear and balanced proportion.',
    story: 'The VERA frame began with a simple idea: create a silhouette that feels distinctive without demanding attention. Drawn with continuous curves and subtle beveled edges, it flatters nearly every facial contour.',
    features: [
      'Hand-finished Italian cellulose acetate',
      'German engineered 5-barrel custom hinges',
      'Ergonomic keyhole bridge for universal comfort',
      'Includes custom leather travel case and microfiber cloth'
    ],
    materials: 'Mazzucchelli 1849 Italian Acetate with custom core wire and electroplated hardware.',
    dimensions: {
      lensWidth: 49,
      bridgeWidth: 20,
      templeLength: 145,
      frameWidth: 136,
      lensHeight: 44,
      weight: 26
    },
    sizes: ['Small', 'Medium', 'Large'],
    isBestSeller: true,
    isNew: false,
    genderFit: 'Unisex',
    frameStyleSvgType: 'round',
    colors: [
      {
        name: 'Obsidian Black',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Havana Tortoise',
        code: 'tortoise',
        hex: '#5c3a21',
        images: {
          front: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Crystal Clear',
        code: 'clear',
        hex: '#E8E5DF',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 2. NOIR 02 - Sunglasses
  {
    id: 'noir-02',
    name: 'NOIR 02',
    category: 'sunglasses',
    frameShape: 'square',
    frameColor: 'black',
    collection: 'signature',
    price: 210,
    rating: 4.95,
    reviewCount: 98,
    sku: 'VRN-SUN-02-BLK',
    subtitle: 'Bold Statement Sunglasses',
    description: 'A striking geometric silhouette with bevelled temples and deep tinted Zeiss lenses for commanding elegance.',
    story: 'Conceived in our Milan studio, NOIR 02 takes cues from mid-century modernist brutalism. Thick, sculpted acetate meets hand-polished chamfers for sharp, light-catching presence.',
    features: [
      '100% UVA / UVB Protection Category 3 Zeiss lenses',
      'Ultra-dense 8mm sculpted acetate facade',
      'Embedded gold-plated core wire with chevron engraving',
      'Anti-reflective back coating to eliminate interior glare'
    ],
    materials: 'High-density block acetate with 24k gold-plated internal wire core.',
    dimensions: {
      lensWidth: 53,
      bridgeWidth: 19,
      templeLength: 145,
      frameWidth: 144,
      lensHeight: 46,
      weight: 34
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: true,
    isNew: false,
    uvProtection: '100% UV400 Protection (Cat 3)',
    genderFit: 'Unisex',
    frameStyleSvgType: 'square',
    colors: [
      {
        name: 'Pitch Black',
        code: 'black',
        hex: '#0A0A0A',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Smoked Tortoise',
        code: 'tortoise',
        hex: '#4A3525',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 3. LUNE 03 - Optical
  {
    id: 'lune-03',
    name: 'LUNE 03',
    category: 'optical',
    frameShape: 'oval',
    frameColor: 'gold',
    collection: 'lumiere',
    price: 175,
    rating: 4.85,
    reviewCount: 64,
    sku: 'VRN-OPT-03-GLD',
    subtitle: 'Featherweight Titanium Oval',
    description: 'An ethereal Japanese beta-titanium wire frame offering feather-light balance and timeless minimalist poise.',
    story: 'LUNE was created for those who believe the best frames are felt, not seen. Weighing under 18 grams, its micro-grooved rim wire holds custom lenses with near-invisible precision.',
    features: [
      '100% Pure Japanese Beta-Titanium construction',
      'Hypoallergenic ceramic nose pads with subtle laser engraving',
      'Flexible spring temples for pressure-free all-day wear',
      'Scratch-resistant satin champagne electroplating'
    ],
    materials: 'Japanese Grade-A Beta Titanium with silicone cushioned temple tips.',
    dimensions: {
      lensWidth: 48,
      bridgeWidth: 21,
      templeLength: 140,
      frameWidth: 132,
      lensHeight: 41,
      weight: 16
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: false,
    isNew: true,
    genderFit: 'Tailored Slim',
    frameStyleSvgType: 'oval',
    colors: [
      {
        name: 'Champagne Gold',
        code: 'gold',
        hex: '#C5A880',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Sterling Silver',
        code: 'silver',
        hex: '#D0D0D0',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 4. ATLAS 04 - Sunglasses
  {
    id: 'atlas-04',
    name: 'ATLAS 04',
    category: 'sunglasses',
    frameShape: 'aviator',
    frameColor: 'gold',
    collection: 'signature',
    price: 225,
    rating: 4.92,
    reviewCount: 110,
    sku: 'VRN-SUN-04-GLD',
    subtitle: 'Sculpted Navigator Aviator',
    description: 'A contemporary reimagining of the classic aviator, featuring a squared double-bridge and warm olive-gradient lenses.',
    story: 'ATLAS takes flight heritage into the contemporary design salon. With clean horizontal top bars and tapered titanium temples, it blends vintage speed with modern tailoring.',
    features: [
      'Dual-bridge structural titanium architecture',
      'Gradient olive polarized sun lenses with oleophobic coating',
      'Laser-etched VÉRANO insignia on temple ends',
      'Full UV400 spectrum filtration'
    ],
    materials: 'High-tensile monel alloy with polished titanium sweat bar.',
    dimensions: {
      lensWidth: 56,
      bridgeWidth: 16,
      templeLength: 145,
      frameWidth: 142,
      lensHeight: 48,
      weight: 29
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: true,
    isNew: false,
    uvProtection: '100% UV400 Polarized',
    genderFit: 'Unisex',
    frameStyleSvgType: 'aviator',
    colors: [
      {
        name: 'Brushed Gold',
        code: 'gold',
        hex: '#BFA15F',
        images: {
          front: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Matte Gunmetal',
        code: 'black',
        hex: '#2B2B2B',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 5. NOVA 05 - Optical
  {
    id: 'nova-05',
    name: 'NOVA 05',
    category: 'optical',
    frameShape: 'square',
    frameColor: 'tortoise',
    collection: 'essential',
    price: 195,
    rating: 4.88,
    reviewCount: 76,
    sku: 'VRN-OPT-05-TOR',
    subtitle: 'Tailored Square Optical',
    description: 'Clean proportions and refined bevels make NOVA an indispensable everyday optical frame with intellectual warmth.',
    story: 'Created as the quintessential studio glasses, NOVA blends structured square geometry with gently rounded interior edges for universal day-long comfort.',
    features: [
      'Rich amber and dark chestnut vintage tortoise tones',
      'Dual pin rivets hand-hammered on front frame and temples',
      'Precision step-cut temple profile',
      'Optimal lens geometry for progressive and single vision prescriptions'
    ],
    materials: 'Italian organic cellulose acetate with steel-reinforced cores.',
    dimensions: {
      lensWidth: 51,
      bridgeWidth: 19,
      templeLength: 145,
      frameWidth: 139,
      lensHeight: 43,
      weight: 28
    },
    sizes: ['Small', 'Medium', 'Large'],
    isBestSeller: false,
    isNew: true,
    genderFit: 'Unisex',
    frameStyleSvgType: 'square',
    colors: [
      {
        name: 'Tokyo Amber Tortoise',
        code: 'tortoise',
        hex: '#7A4A27',
        images: {
          front: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Deep Espresso',
        code: 'brown',
        hex: '#2E1E14',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 6. SOL 06 - Sunglasses
  {
    id: 'sol-06',
    name: 'SOL 06',
    category: 'sunglasses',
    frameShape: 'round',
    frameColor: 'amber',
    collection: 'archive',
    price: 195,
    rating: 4.82,
    reviewCount: 53,
    sku: 'VRN-SUN-06-AMB',
    subtitle: 'Riviera Round Sunglasses',
    description: 'An iconic rounded silhouette inspired by 1960s French cinema, detailed with crystal amber frames and warm sepia lenses.',
    story: 'SOL evokes golden afternoon light along the Mediterranean coast. Its smooth, hand-tumbled rims and warm tint capture an unapologetically romantic mood.',
    features: [
      'Hand-tumbled translucent amber acetate',
      'Warm gradient bronze CR-39 sun lenses',
      'Concealed barrel hinge system',
      '100% UVA/UVB filter'
    ],
    materials: 'Plant-based biodegradable cellulose acetate.',
    dimensions: {
      lensWidth: 49,
      bridgeWidth: 22,
      templeLength: 142,
      frameWidth: 137,
      lensHeight: 45,
      weight: 27
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: false,
    isNew: false,
    uvProtection: '100% UV400 Protection',
    genderFit: 'Unisex',
    frameStyleSvgType: 'round',
    colors: [
      {
        name: 'Warm Amber',
        code: 'amber',
        hex: '#C68B45',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Midnight Onyx',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 7. ELISE 07 - Optical
  {
    id: 'elise-07',
    name: 'ELISE 07',
    category: 'optical',
    frameShape: 'cat-eye',
    frameColor: 'champagne',
    collection: 'lumiere',
    price: 165,
    rating: 4.91,
    reviewCount: 89,
    sku: 'VRN-OPT-07-CMP',
    subtitle: 'Sculpted Subtle Cat-Eye',
    description: 'A delicate upward sweep at the temple gives ELISE a discreet lift that illuminates the eyes without overpowering the face.',
    story: 'Balancing mid-century glamour with modern restraint, ELISE softens the traditional cat-eye with fluid contours and crystal champagne acetate.',
    features: [
      'Subtle lifted browline with optical contouring',
      'Ultra-clear crystal champagne organic acetate',
      'Gold wire temple accents visible through translucent frame',
      'Engineered for light weight and zero nose pinch'
    ],
    materials: 'High-clarity crystal acetate with nickel-free hardware.',
    dimensions: {
      lensWidth: 50,
      bridgeWidth: 18,
      templeLength: 140,
      frameWidth: 135,
      lensHeight: 41,
      weight: 23
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: true,
    isNew: false,
    genderFit: 'Tailored Slim',
    frameStyleSvgType: 'cat-eye',
    colors: [
      {
        name: 'Champagne Crystal',
        code: 'champagne',
        hex: '#E2D5BE',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Noir Gloss',
        code: 'black',
        hex: '#141414',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 8. VELA 08 - Sunglasses
  {
    id: 'vela-08',
    name: 'VELA 08',
    category: 'sunglasses',
    frameShape: 'oversized',
    frameColor: 'black',
    collection: 'nocturne',
    price: 215,
    rating: 4.96,
    reviewCount: 72,
    sku: 'VRN-SUN-08-BLK',
    subtitle: 'Dramatic Oversized Square',
    description: 'An uncompromising oversized frame crafted with wide sculptural temples for maximum sun protection and editorial presence.',
    story: 'VELA was designed for high sun exposure and uncompromising chic. The sweeping wide temples block peripheral glare while framing the jawline in structured beauty.',
    features: [
      'Wide-shield temples for enhanced peripheral protection',
      'Solid dark smoke lenses with 100% UV400 shield',
      'Custom gold-inlaid monogram emblem',
      'Comfort-molded nose pads integrated into frame bridge'
    ],
    materials: 'Sculpted Italian acetate with heavyweight 7-barrel hinges.',
    dimensions: {
      lensWidth: 55,
      bridgeWidth: 18,
      templeLength: 145,
      frameWidth: 147,
      lensHeight: 50,
      weight: 38
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: false,
    isLimited: true,
    uvProtection: '100% UV400 Protection (Cat 3)',
    genderFit: 'Wide Fit',
    frameStyleSvgType: 'oversized',
    colors: [
      {
        name: 'Deep Pitch',
        code: 'black',
        hex: '#0D0D0D',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Dark Tortoise Shell',
        code: 'tortoise',
        hex: '#3E2A1C',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 9. ARDEN 09 - Optical
  {
    id: 'arden-09',
    name: 'ARDEN 09',
    category: 'optical',
    frameShape: 'rectangle',
    frameColor: 'clear',
    collection: 'essential',
    price: 180,
    rating: 4.87,
    reviewCount: 68,
    sku: 'VRN-OPT-09-CLR',
    subtitle: 'Streamlined Narrow Rectangle',
    description: 'A sharp, low-profile rectangular frame that brings understated 90s minimalism into contemporary boardroom focus.',
    story: 'ARDEN celebrates the clean horizontal line. Refined proportions create an authoritative yet approachable presence that complements round and oval face shapes.',
    features: [
      'Low-profile narrow height for seamless progressive or reading use',
      'Dual internal wire core reinforcement',
      'Hand-polished satin-sheen frame finish',
      'Micro-chamfered rim edge'
    ],
    materials: 'Italian cellulose acetate with stainless steel hardware.',
    dimensions: {
      lensWidth: 52,
      bridgeWidth: 17,
      templeLength: 145,
      frameWidth: 138,
      lensHeight: 36,
      weight: 25
    },
    sizes: ['Small', 'Medium', 'Large'],
    isBestSeller: false,
    isNew: false,
    genderFit: 'Unisex',
    frameStyleSvgType: 'rectangle',
    colors: [
      {
        name: 'Smoke Grey Crystal',
        code: 'clear',
        hex: '#C8C6C1',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Gloss Black',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 10. ORION 10 - Sunglasses
  {
    id: 'orion-10',
    name: 'ORION 10',
    category: 'sunglasses',
    frameShape: 'cat-eye',
    frameColor: 'tortoise',
    collection: 'archive',
    price: 235,
    rating: 4.98,
    reviewCount: 88,
    sku: 'VRN-SUN-10-TOR',
    subtitle: 'Sharpened Razor Cat-Eye',
    description: 'A high-drama angular cat-eye sunglasses silhouette with razor-sharp contours and gradient warm brown sun lenses.',
    story: 'ORION was engineered to turn heads. Its faceted frame facets catch ambient light dynamically, transforming everyday sunlight into a runway moment.',
    features: [
      'Multi-faceted geometric diamond cut frame face',
      'Ultra-dense Mazzucchelli acetate in Havana amber',
      'Custom gold screwhead hinge accents',
      'Full spectrum UV400 sun blocking'
    ],
    materials: 'Heavy gauge Italian acetate, 5-barrel gold plated hinges.',
    dimensions: {
      lensWidth: 52,
      bridgeWidth: 18,
      templeLength: 142,
      frameWidth: 143,
      lensHeight: 38,
      weight: 31
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: true,
    isLimited: true,
    uvProtection: '100% UV400 Protection (Cat 3)',
    genderFit: 'Tailored Slim',
    frameStyleSvgType: 'cat-eye',
    colors: [
      {
        name: 'Havana Sun Tortoise',
        code: 'tortoise',
        hex: '#6B4226',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Jet Black',
        code: 'black',
        hex: '#0A0A0A',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 11. ROMA 11 - Optical
  {
    id: 'roma-11',
    name: 'ROMA 11',
    category: 'optical',
    frameShape: 'round',
    frameColor: 'brown',
    collection: 'signature',
    price: 210,
    rating: 4.89,
    reviewCount: 57,
    sku: 'VRN-OPT-11-BRN',
    subtitle: 'Pantoscopic Round Optical',
    description: 'An intellectual round frame with a distinguished saddle bridge and warm walnut acetate hues.',
    story: 'Named after the timeless architecture of the Eternal City, ROMA captures the scholarly grace of vintage European eyewear with modern ergonomic refinement.',
    features: [
      'Hand-carved saddle bridge for optimal weight distribution',
      'Solid core wire with guilloché filigree pattern',
      'Beveled rim edges that minimize optical distortion',
      'Featherweight balance for extended daily study and work'
    ],
    materials: 'Organic Italian acetate with laser-engraved interior core.',
    dimensions: {
      lensWidth: 48,
      bridgeWidth: 21,
      templeLength: 145,
      frameWidth: 135,
      lensHeight: 45,
      weight: 25
    },
    sizes: ['Small', 'Medium', 'Large'],
    isBestSeller: false,
    isNew: true,
    genderFit: 'Unisex',
    frameStyleSvgType: 'round',
    colors: [
      {
        name: 'Warm Walnut',
        code: 'brown',
        hex: '#533B2C',
        images: {
          front: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Classic Black',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 12. SIENNA 12 - Sunglasses
  {
    id: 'sienna-12',
    name: 'SIENNA 12',
    category: 'sunglasses',
    frameShape: 'oval',
    frameColor: 'brown',
    collection: 'essential',
    price: 205,
    rating: 4.84,
    reviewCount: 46,
    sku: 'VRN-SUN-12-BRN',
    subtitle: 'Effortless Soft Oval',
    description: 'An understated soft oval frame with gently rounded thick acetate edges that exude effortless coastal chic.',
    story: 'SIENNA brings calm elegance to bright days. Its fluid geometry sits comfortably on square and angular face structures.',
    features: [
      'Tuscan terracotta and deep caramel colorways',
      'Solid brown tinted sun lenses with backside anti-glare',
      'Subtle integrated logo plaques',
      '100% UV400 filtration'
    ],
    materials: 'Hand-polished cellulose acetate with spring tension hinges.',
    dimensions: {
      lensWidth: 50,
      bridgeWidth: 20,
      templeLength: 145,
      frameWidth: 137,
      lensHeight: 40,
      weight: 27
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: false,
    isNew: false,
    uvProtection: '100% UV400 Protection',
    genderFit: 'Unisex',
    frameStyleSvgType: 'oval',
    colors: [
      {
        name: 'Terracotta Brown',
        code: 'brown',
        hex: '#7B4A34',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Onyx Black',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 13. FRAME 14 - Blue Light
  {
    id: 'frame-14',
    name: 'FRAME 14',
    category: 'blue-light',
    frameShape: 'round',
    frameColor: 'clear',
    collection: 'essential',
    price: 125,
    rating: 4.93,
    reviewCount: 165,
    sku: 'VRN-BLU-14-CLR',
    subtitle: 'Screen Comfort Round Frame',
    description: 'Designed specifically for digital work. Features ultra-clarity blue light filtering lenses that reduce screen glare without yellowish tint.',
    story: 'FRAME 14 addresses modern digital lifestyles with understated beauty. We engineered our HEV Blue Shield lenses to maintain true-to-life color reproduction while blocking harsh monitor reflections.',
    features: [
      'Premium HEV Blue Shield coating blocks high-energy blue wavelength light',
      'Non-yellowing crystal lens substrate keeps colors natural for designers & creatives',
      'Featherweight clear acetate frame for zero head fatigue',
      'Dual anti-reflective coating on both front and back surfaces'
    ],
    materials: 'Eco-cellulose clear acetate with stainless steel barrel hinges.',
    dimensions: {
      lensWidth: 49,
      bridgeWidth: 20,
      templeLength: 142,
      frameWidth: 135,
      lensHeight: 43,
      weight: 22
    },
    sizes: ['Small', 'Medium', 'Large'],
    isBestSeller: true,
    isNew: false,
    genderFit: 'Unisex',
    frameStyleSvgType: 'round',
    colors: [
      {
        name: 'Translucent Crystal',
        code: 'clear',
        hex: '#E9E7E1',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Charcoal Smoke',
        code: 'black',
        hex: '#2B2B2B',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 14. FRAME 16 - Blue Light
  {
    id: 'frame-16',
    name: 'FRAME 16',
    category: 'blue-light',
    frameShape: 'square',
    frameColor: 'tortoise',
    collection: 'signature',
    price: 135,
    rating: 4.88,
    reviewCount: 94,
    sku: 'VRN-BLU-16-TOR',
    subtitle: 'Classic Studio Blue Light',
    description: 'Structured square proportions paired with advanced anti-glare screen lenses for programmers, writers, and digital pioneers.',
    story: 'FRAME 16 turns screen time into comfort. Crafted with generous lens surface area to provide wide panoramic field of view across multi-display workspaces.',
    features: [
      'High-transmission blue-light filtration with 99.8% visual clarity',
      'Wide viewing angle ideal for dual-monitor computer setups',
      'Satin-touch temple arms with anti-slip micro texture',
      'Scratch-resistant oleophobic hard coat repels fingerprints'
    ],
    materials: 'Hand-finished Italian acetate with custom wire core.',
    dimensions: {
      lensWidth: 52,
      bridgeWidth: 19,
      templeLength: 145,
      frameWidth: 140,
      lensHeight: 44,
      weight: 26
    },
    sizes: ['Small', 'Medium', 'Large'],
    isBestSeller: false,
    isNew: true,
    genderFit: 'Unisex',
    frameStyleSvgType: 'square',
    colors: [
      {
        name: 'Amber Tortoise',
        code: 'tortoise',
        hex: '#6B4226',
        images: {
          front: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Matte Ink',
        code: 'black',
        hex: '#141414',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 15. FRAME 18 - Blue Light
  {
    id: 'frame-18',
    name: 'FRAME 18',
    category: 'blue-light',
    frameShape: 'rectangle',
    frameColor: 'gold',
    collection: 'lumiere',
    price: 145,
    rating: 4.95,
    reviewCount: 112,
    sku: 'VRN-BLU-18-GLD',
    subtitle: 'Titanium Wire Blue Light',
    description: 'Precision Japanese titanium frame with ultra-thin profile and state-of-the-art blue light filtering optical lenses.',
    story: 'So light you will forget you are wearing them. FRAME 18 was tailored for marathon work sessions, eliminating bridge pressure and temple squeeze completely.',
    features: [
      'Ultra-pure Japanese titanium frame weighing under 15g',
      'Advanced 420nm blue-violet light filtration',
      'Anti-fog and anti-static premium surface coating',
      'Soft medical-grade silicone nose pads'
    ],
    materials: 'Japanese Beta-Titanium and ion-plated gold coating.',
    dimensions: {
      lensWidth: 50,
      bridgeWidth: 20,
      templeLength: 140,
      frameWidth: 134,
      lensHeight: 38,
      weight: 15
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: true,
    isNew: false,
    genderFit: 'Tailored Slim',
    frameStyleSvgType: 'rectangle',
    colors: [
      {
        name: 'Brushed Champagne',
        code: 'gold',
        hex: '#C5A880',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Palladium Silver',
        code: 'silver',
        hex: '#CCCCCC',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 16. FRAME 20 - Blue Light
  {
    id: 'frame-20',
    name: 'FRAME 20',
    category: 'blue-light',
    frameShape: 'cat-eye',
    frameColor: 'black',
    collection: 'essential',
    price: 130,
    rating: 4.86,
    reviewCount: 78,
    sku: 'VRN-BLU-20-BLK',
    subtitle: 'Modern Cat-Eye Blue Light',
    description: 'A stylish feline silhouette with high-performance digital lenses that keep you sharp on video calls and all-day screen work.',
    story: 'Why compromise fashion during office hours? FRAME 20 provides high optical performance wrapped in an editorial cat-eye that frames your gaze with distinction.',
    features: [
      'Flattering subtle cat-eye silhouette designed for video meetings',
      'Advanced anti-reflective coating reduces camera glare and reflections',
      'Engineered blue light absorption filter without tint discoloration',
      'Smooth hand-beveled comfort edges'
    ],
    materials: 'Premium cellulose acetate with durable 5-barrel steel hinges.',
    dimensions: {
      lensWidth: 51,
      bridgeWidth: 18,
      templeLength: 142,
      frameWidth: 137,
      lensHeight: 42,
      weight: 24
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: false,
    isNew: false,
    genderFit: 'Tailored Slim',
    frameStyleSvgType: 'cat-eye',
    colors: [
      {
        name: 'Onyx Black',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Champagne Nude',
        code: 'champagne',
        hex: '#D7C7B0',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 17. KAIRO 21 - Optical
  {
    id: 'kairo-21',
    name: 'KAIRO 21',
    category: 'optical',
    frameShape: 'square',
    frameColor: 'black',
    collection: 'archive',
    price: 220,
    rating: 4.94,
    reviewCount: 61,
    sku: 'VRN-OPT-21-BLK',
    subtitle: 'Architectural Sculpted Square',
    description: 'Thick-gauge Japanese acetate with multi-dimensional bevels and bold stepped temples inspired by architectural monoliths.',
    story: 'KAIRO is for those who appreciate sculptural volume. Carved from 10mm block acetate and hand-polished across 48 painstaking hours.',
    features: [
      'Ultra-dense 10mm block acetate construction',
      'Signature hidden screw locking hinge mechanism',
      'Deep optical groove supports high prescriptions without bulk',
      'Limited production run of 500 numbered pieces'
    ],
    materials: 'Takiron Japanese cellulose acetate with custom 7-barrel hinges.',
    dimensions: {
      lensWidth: 52,
      bridgeWidth: 21,
      templeLength: 145,
      frameWidth: 144,
      lensHeight: 43,
      weight: 36
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: false,
    isLimited: true,
    genderFit: 'Unisex',
    frameStyleSvgType: 'square',
    colors: [
      {
        name: 'Midnight Piano Gloss',
        code: 'black',
        hex: '#0A0A0A',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Tokyo Dark Horn',
        code: 'tortoise',
        hex: '#3B291A',
        images: {
          front: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 18. AURA 22 - Sunglasses
  {
    id: 'aura-22',
    name: 'AURA 22',
    category: 'sunglasses',
    frameShape: 'round',
    frameColor: 'gold',
    collection: 'lumiere',
    price: 240,
    rating: 4.97,
    reviewCount: 92,
    sku: 'VRN-SUN-22-GLD',
    subtitle: 'Filigree Rimless Sun Frame',
    description: 'An exquisite rimless round sunglasses silhouette with 24-karat gold-plated bridge and gradient amethyst lenses.',
    story: 'AURA embodies weightless luxury. Precision screwless rimless mounts let the floating tinted lenses illuminate the gaze.',
    features: [
      '24k Gold-plated titanium hardware with hand-chiseled detailing',
      'Dual-bevel rimless lens construction with diamond polished edges',
      'Carl Zeiss gradient sun lenses with high optical fidelity',
      '100% UVA/UVB/HEV complete solar barrier'
    ],
    materials: 'Solid Japanese Titanium with 24k gold bath electroplating.',
    dimensions: {
      lensWidth: 51,
      bridgeWidth: 20,
      templeLength: 140,
      frameWidth: 136,
      lensHeight: 46,
      weight: 18
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: true,
    isLimited: true,
    uvProtection: '100% UV400 Protection (Cat 3)',
    genderFit: 'Unisex',
    frameStyleSvgType: 'round',
    colors: [
      {
        name: 'Polished Gold / Amethyst',
        code: 'gold',
        hex: '#C5A880',
        images: {
          front: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Silver / Smoke Grey',
        code: 'silver',
        hex: '#CFCFCF',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 19. LYRA 23 - Optical
  {
    id: 'lyra-23',
    name: 'LYRA 23',
    category: 'optical',
    frameShape: 'cat-eye',
    frameColor: 'tortoise',
    collection: 'signature',
    price: 190,
    rating: 4.88,
    reviewCount: 54,
    sku: 'VRN-OPT-23-TOR',
    subtitle: 'Classic Intellectual Cat-Eye',
    description: 'A softly angular cat-eye silhouette crafted with rich honey tortoise acetate and custom pin rivets.',
    story: 'LYRA reimagines the library aesthetic for modern luminaries. Its balanced browline lifts the face while keeping proportions timeless.',
    features: [
      'Deep honey and cognac tortoise patterns',
      'Reinforced keyhole nose bridge',
      'Dual-barrel custom pin hinge assemblies',
      'Hand-buffed natural high-gloss finish'
    ],
    materials: 'Italian organic cellulose acetate.',
    dimensions: {
      lensWidth: 50,
      bridgeWidth: 19,
      templeLength: 142,
      frameWidth: 137,
      lensHeight: 41,
      weight: 25
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: false,
    isNew: false,
    genderFit: 'Tailored Slim',
    frameStyleSvgType: 'cat-eye',
    colors: [
      {
        name: 'Honey Cognac Tortoise',
        code: 'tortoise',
        hex: '#8C5229',
        images: {
          front: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Gloss Black',
        code: 'black',
        hex: '#111111',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 20. ZEPHYR 24 - Sunglasses
  {
    id: 'zephyr-24',
    name: 'ZEPHYR 24',
    category: 'sunglasses',
    frameShape: 'aviator',
    frameColor: 'silver',
    collection: 'essential',
    price: 215,
    rating: 4.91,
    reviewCount: 71,
    sku: 'VRN-SUN-24-SLV',
    subtitle: 'Geometric Minimal Aviator',
    description: 'A modernized flat-top aviator frame constructed from surgical stainless steel with ice-blue polarized sun lenses.',
    story: 'ZEPHYR strips away the excess from traditional pilot sunglasses. Its continuous laser-cut browline sits flat and flush for razor-sharp aerodynamic chic.',
    features: [
      'Flat-top monolithic brow bar engineering',
      'Ice-blue flash mirror polarized sun lenses',
      'Flexible silicon temple socks for snug athletic hold',
      '100% UV400 and high reflection glare suppression'
    ],
    materials: 'Medical grade 316L stainless steel and titanium nose bridge pads.',
    dimensions: {
      lensWidth: 57,
      bridgeWidth: 15,
      templeLength: 145,
      frameWidth: 144,
      lensHeight: 47,
      weight: 28
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: false,
    isNew: true,
    uvProtection: '100% UV400 Polarized',
    genderFit: 'Unisex',
    frameStyleSvgType: 'aviator',
    colors: [
      {
        name: 'Platinum Silver',
        code: 'silver',
        hex: '#D1D1D1',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Matte Black',
        code: 'black',
        hex: '#161616',
        images: {
          front: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 21. METIS 25 - Optical
  {
    id: 'metis-25',
    name: 'METIS 25',
    category: 'optical',
    frameShape: 'round',
    frameColor: 'clear',
    collection: 'lumiere',
    price: 185,
    rating: 4.89,
    reviewCount: 63,
    sku: 'VRN-OPT-25-CLR',
    subtitle: 'Pure Minimal Round Wire',
    description: 'An immaculate circular frame combining translucent crystal rims with ultra-slender gold wire temples.',
    story: 'METIS balances the warmth of organic acetate with the structural precision of titanium wire. It is the epitome of the quiet luxury aesthetic.',
    features: [
      'Hybrid composition: Crystal acetate eye rims with titanium skeleton',
      'Featherweight 19g overall frame mass',
      'Anti-reflective clear demo lenses included',
      'Curved comfort temple tips that rest naturally behind the ear'
    ],
    materials: 'Mazzucchelli clear acetate with Japanese titanium wire temples.',
    dimensions: {
      lensWidth: 49,
      bridgeWidth: 21,
      templeLength: 142,
      frameWidth: 136,
      lensHeight: 45,
      weight: 19
    },
    sizes: ['Small', 'Medium'],
    isBestSeller: false,
    isNew: false,
    genderFit: 'Unisex',
    frameStyleSvgType: 'round',
    colors: [
      {
        name: 'Crystal & Warm Gold',
        code: 'clear',
        hex: '#E5E2DC',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Smoke Grey & Silver',
        code: 'silver',
        hex: '#C0BEB9',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 22. DUSK 26 - Sunglasses
  {
    id: 'dusk-26',
    name: 'DUSK 26',
    category: 'sunglasses',
    frameShape: 'rectangle',
    frameColor: 'black',
    collection: 'nocturne',
    price: 220,
    rating: 4.93,
    reviewCount: 81,
    sku: 'VRN-SUN-26-BLK',
    subtitle: 'Sharp Blade Rectangle Sun',
    description: 'A low-slung, ultra-horizontal rectangular sunglasses frame with razor-sharp beveled edges and obsidian dark lenses.',
    story: 'DUSK is unapologetic attitude. Influenced by Tokyo night street style and avant-garde runway architecture, it commands attention in every room.',
    features: [
      'Low-profile 34mm lens height for high-impact edge',
      'Solid dark grey CR-39 sun lenses with 100% UV400',
      'Wide blade temples with inset metallic emblem',
      'Hand-tumbled bevels that catch the flash of cameras'
    ],
    materials: 'High-density block acetate with 5-barrel custom hinges.',
    dimensions: {
      lensWidth: 54,
      bridgeWidth: 19,
      templeLength: 145,
      frameWidth: 145,
      lensHeight: 34,
      weight: 32
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: true,
    isNew: false,
    uvProtection: '100% UV400 Protection (Cat 3)',
    genderFit: 'Unisex',
    frameStyleSvgType: 'rectangle',
    colors: [
      {
        name: 'Obsidian Gloss',
        code: 'black',
        hex: '#080808',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Dark Tortoise Blade',
        code: 'tortoise',
        hex: '#4A3423',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 23. CYGNUS 27 - Optical
  {
    id: 'cygnus-27',
    name: 'CYGNUS 27',
    category: 'optical',
    frameShape: 'aviator',
    frameColor: 'gold',
    collection: 'archive',
    price: 200,
    rating: 4.86,
    reviewCount: 47,
    sku: 'VRN-OPT-27-GLD',
    subtitle: 'Refined Wire Optical Aviator',
    description: 'An impeccably tailored optical aviator with subtle double bridge and warm champagne plating.',
    story: 'CYGNUS reimagines the pilot silhouette for indoor intellectual pursuits. Lightweight titanium wire brings crisp symmetry to the face without bulk.',
    features: [
      'Featherlight titanium double bridge architecture',
      'Integrated silicone nose pads with titanium core',
      'Ultra-thin temple profiles that flex gently around temples',
      'Pre-fitted with premium anti-reflective demo lenses'
    ],
    materials: 'Japanese Beta-Titanium with champagne gold vapor deposition coating.',
    dimensions: {
      lensWidth: 54,
      bridgeWidth: 17,
      templeLength: 145,
      frameWidth: 140,
      lensHeight: 46,
      weight: 18
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: false,
    isNew: true,
    genderFit: 'Unisex',
    frameStyleSvgType: 'aviator',
    colors: [
      {
        name: 'Champagne Gold',
        code: 'gold',
        hex: '#C5A880',
        images: {
          front: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Gunmetal Titanium',
        code: 'black',
        hex: '#2F2F2F',
        images: {
          front: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  },

  // 24. SOLIS 28 - Sunglasses
  {
    id: 'solis-28',
    name: 'SOLIS 28',
    category: 'sunglasses',
    frameShape: 'oversized',
    frameColor: 'amber',
    collection: 'signature',
    price: 230,
    rating: 4.95,
    reviewCount: 104,
    sku: 'VRN-SUN-28-AMB',
    subtitle: 'Golden Hour Oversized Round',
    description: 'A luminous oversized round silhouette with thick crystal amber acetate and gradient bronze polarized sun protection.',
    story: 'SOLIS pays homage to Mediterranean late summers. The generous rounded lenses bathe your surroundings in warm golden hues while providing total UV400 defense.',
    features: [
      'Expansive 56mm circular lenses for panoramic shade',
      'Warm cognac and amber crystal acetate frames',
      'Custom gold filigree temple core visible through translucent sides',
      'High-efficiency polarization reduces water and pavement glare'
    ],
    materials: 'High-purity organic cellulose acetate with gold hardware.',
    dimensions: {
      lensWidth: 56,
      bridgeWidth: 19,
      templeLength: 145,
      frameWidth: 148,
      lensHeight: 52,
      weight: 35
    },
    sizes: ['Medium', 'Large'],
    isBestSeller: true,
    isNew: false,
    uvProtection: '100% UV400 Polarized',
    genderFit: 'Unisex',
    frameStyleSvgType: 'oversized',
    colors: [
      {
        name: 'Cognac Amber',
        code: 'amber',
        hex: '#B87A38',
        images: {
          front: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1000&q=85'
        }
      },
      {
        name: 'Deep Eclipse Black',
        code: 'black',
        hex: '#0F0F0F',
        images: {
          front: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85',
          angle: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1000&q=85',
          model: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
          detail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85'
        }
      }
    ]
  }
];

export const HERO_PRODUCTS = PRODUCTS.slice(0, 4);

export const ACCESSORIES = [
  {
    id: 'acc-case',
    name: 'Full-Grain Leather Eyewear Case',
    price: 45,
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80',
    description: 'Hand-stitched vegetable-tanned leather travel sleeve with magnetic clasp and soft microfiber lining.'
  },
  {
    id: 'acc-spray',
    name: 'Precision Optical Care & Polish Kit',
    price: 24,
    image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80',
    description: 'Botanical anti-fog spray, dual-sided microfiber polishing cloth, and precision micro-screwdriver.'
  },
  {
    id: 'acc-chain',
    name: 'Solid Brass & Silk Eyewear Cord',
    price: 38,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80',
    description: 'Braided mulberry silk cord with brushed brass end-caps and adjustable silicone grip loops.'
  }
];
