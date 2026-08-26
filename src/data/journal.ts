import { JournalArticle } from '../types';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    slug: 'how-to-choose-the-right-frame-shape',
    title: 'The Architecture of Facial Geometry: How to Choose Your Frame',
    subtitle: 'A structural guide to matching frame lines, brow curvature, and jaw angles.',
    category: 'Style & Proportion',
    readTime: '4 min read',
    date: 'OCTOBER 14, 2025',
    author: 'Elena Rostova',
    authorRole: 'Head of Optical Design',
    coverImage: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1200&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=85',
    excerpt: 'Selecting the ideal eyewear is less about following trends and more about harmonious architectural contrast. When frame geometry balances natural facial bone structure, the result is effortless poise.',
    content: [
      {
        type: 'paragraph',
        text: 'Eyewear sits directly at the visual epicenter of human interaction. Before someone notices the tailoring of a coat or the weave of a scarf, they look into your eyes. When designed with precision, glasses do not conceal who you are; they frame your perspective.'
      },
      {
        type: 'heading',
        text: 'The Law of Geometric Opposition'
      },
      {
        type: 'paragraph',
        text: 'The fundamental rule of optical styling is counter-balance. If your facial architecture features strong angular lines—such as a defined jawline or high cheekbones—soft circular or rounded oval silhouettes introduce fluid harmony. Conversely, softer, circular face shapes gain instant definition from structured rectangular or square frames.'
      },
      {
        type: 'quote',
        text: 'True style in eyewear is never about overpowering the face; it is about creating an unbroken dialogue between bone structure and sculpted acetate.'
      },
      {
        type: 'paragraph',
        text: 'Pay careful attention to the brow line. An ideal frame should follow or gently echo the natural curve of your eyebrows without sitting above them or cutting awkwardly across them. The top rim serves as an eyebrow frame, reinforcing your natural expressions.'
      }
    ],
    relatedProductIds: ['vera-01', 'noir-02', 'nova-05']
  },
  {
    id: 'art-2',
    slug: 'a-guide-to-eyewear-proportions',
    title: 'Deciphering the Triple Metric: 52 — 19 — 140',
    subtitle: 'Understanding lens width, bridge span, and temple length for bespoke fit.',
    category: 'Fit & Ergonomics',
    readTime: '3 min read',
    date: 'NOVEMBER 02, 2025',
    author: 'Julian Thorne',
    authorRole: 'Master Frame Maker',
    coverImage: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1200&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=800&q=85',
    excerpt: 'Stamped inside the temple of every fine pair of glasses is a three-number sequence. Here is the engineering science behind each millimeter.',
    content: [
      {
        type: 'paragraph',
        text: 'The numbers stamped in gold foil inside your eyewear arm are not serial codes; they are the exact anatomical measurements of the frame in millimeters. Understanding these three numbers ensures you will never buy a poorly balanced frame again.'
      },
      {
        type: 'heading',
        text: '1. Lens Width (e.g. 52mm)'
      },
      {
        type: 'paragraph',
        text: 'The first number measures the horizontal diameter of a single lens at its widest point. Typically ranging between 48mm and 56mm, this determines how much of your eye zone is covered.'
      },
      {
        type: 'heading',
        text: '2. Bridge Width (e.g. 19mm)'
      },
      {
        type: 'paragraph',
        text: 'The middle figure represents the distance between the two lenses across the bridge of your nose. If you have a narrow nasal bridge, numbers between 16-18mm provide secure grip, while wider bridges benefit from 19-22mm.'
      },
      {
        type: 'heading',
        text: '3. Temple Length (e.g. 140mm or 145mm)'
      },
      {
        type: 'paragraph',
        text: 'The final number is the length of the side arms from the front hinge to the curved tip behind your ear. Proper temple length prevents forward slip without pinching the mastoid bone.'
      }
    ],
    relatedProductIds: ['lune-03', 'atlas-04', 'arden-09']
  },
  {
    id: 'art-3',
    slug: 'sunglasses-styles-through-the-years',
    title: 'The Silhouette Evolution: Sunglasses from Côte d’Azur to Modern Minimal',
    subtitle: 'A visual retrospective on twentieth-century cinema icons and their eyewear.',
    category: 'Heritage & Design',
    readTime: '5 min read',
    date: 'DECEMBER 18, 2025',
    author: 'Marcus Vance',
    authorRole: 'Curator & Archivist',
    coverImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=85',
    excerpt: 'From 1960s Riviera round rims to brutalist 1990s razor rectangles, trace the timeless archetypes that inspired our Nocturne and Archive collections.',
    content: [
      {
        type: 'paragraph',
        text: 'Few accessories possess the transformative charisma of dark sunglasses. Throughout modern cultural history, sunglasses have served as both armor and proclamation.'
      },
      {
        type: 'quote',
        text: 'A pair of black sunglasses converts ordinary daylight into cinematic poetry.'
      },
      {
        type: 'paragraph',
        text: 'In crafting the VÉRANO NOIR 02 and VELA 08, we studied vintage French acetates from 1965. The goal was not mere nostalgia, but distilling the raw proportion that made those silhouettes eternal.'
      }
    ],
    relatedProductIds: ['noir-02', 'sol-06', 'vela-08', 'dusk-26']
  },
  {
    id: 'art-4',
    slug: 'how-to-care-for-your-frames',
    title: 'Preserving the Luster: The Art of Acetate & Titanium Maintenance',
    subtitle: 'Expert techniques for cleaning lenses, preventing temple warping, and ultrasonic baths.',
    category: 'Craft & Care',
    readTime: '3 min read',
    date: 'JANUARY 10, 2026',
    author: 'Julian Thorne',
    authorRole: 'Master Frame Maker',
    coverImage: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=1200&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85',
    excerpt: 'Fine cellulose acetate is an organic, plant-derived material that breathes and matures. Learn how to maintain showroom luster for decades.',
    content: [
      {
        type: 'paragraph',
        text: 'Unlike petroleum plastics, cotton-derived Italian cellulose acetate has a silky organic warmth that responds to human touch. With simple rituals, your frames will maintain their depth of color and crisp hinges for a lifetime.'
      },
      {
        type: 'heading',
        text: 'Always Use Both Hands'
      },
      {
        type: 'paragraph',
        text: 'Removing your glasses with a single hand places asymmetric torque on the opposite hinge. Over months, this stretches the frame out of alignment. Always grasp both temples simultaneously.'
      },
      {
        type: 'heading',
        text: 'Lukewarm Water and Microfiber Only'
      },
      {
        type: 'paragraph',
        text: 'Never use clothing, paper towels, or household glass cleaner on coated optical lenses. Rinse under lukewarm water to flush micro-dust particles, then buff gently with our high-density microfiber cloth.'
      }
    ],
    relatedProductIds: ['vera-01', 'roma-11', 'kairo-21']
  },
  {
    id: 'art-5',
    slug: 'building-your-everyday-eyewear-collection',
    title: 'The Eyewear Wardrobe: Building a Multi-Frame Rotation',
    subtitle: 'Why modern professionals rotate between optical, screen-shield, and sun frames.',
    category: 'Style & Proportion',
    readTime: '4 min read',
    date: 'FEBRUARY 04, 2026',
    author: 'Elena Rostova',
    authorRole: 'Head of Optical Design',
    coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85',
    excerpt: 'Just as one would not wear running shoes with evening tailoring, modern life calls for distinct eyewear moods for desk, studio, and weekend escapes.',
    content: [
      {
        type: 'paragraph',
        text: 'The concept of wearing a single pair of glasses for 365 days a year is rapidly evolving. Today’s creative thinkers, founders, and connoisseurs build thoughtful eyewear wardrobes.'
      },
      {
        type: 'paragraph',
        text: 'A foundational trio includes: 1) A refined titanium optical frame for formal meetings, 2) A dedicated blue-light shield for deep computer focus, and 3) A statement dark acetate sunglasses silhouette for travel and leisure.'
      }
    ],
    relatedProductIds: ['frame-14', 'lune-03', 'atlas-04']
  },
  {
    id: 'art-6',
    slug: 'choosing-frames-that-match-your-style',
    title: 'The Minimalist Paradigm: Clean Lines & Warm Metallics',
    subtitle: 'How subtle champagnes and clear crystal acetates brighten skin tones.',
    category: 'Trends & Insights',
    readTime: '3 min read',
    date: 'FEBRUARY 20, 2026',
    author: 'Marcus Vance',
    authorRole: 'Curator & Archivist',
    coverImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85',
    excerpt: 'Explore why translucent champagne crystals and featherweight gold wire have become the benchmark of understated contemporary luxury.',
    content: [
      {
        type: 'paragraph',
        text: 'There is profound confidence in transparency. Translucent crystal frames allow natural facial expressions and eye color to take center stage, while subtle champagne undertones reflect ambient light warmly onto the cheekbones.'
      },
      {
        type: 'paragraph',
        text: 'In our Lumière collection, we perfected the refraction index of our clear cellulose to eliminate gray shadows, providing a natural illuminating glow around the eye contour.'
      }
    ],
    relatedProductIds: ['elise-07', 'metis-25', 'aura-22']
  }
];
