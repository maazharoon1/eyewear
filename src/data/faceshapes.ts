import { FrameShape } from '../types';

export interface FaceShapeGuideItem {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  recommendedShapes: FrameShape[];
  avoidShapes: FrameShape[];
  styleTip: string;
  image: string;
  recommendedProductIds: string[];
}

export const FACE_SHAPES_DATA: FaceShapeGuideItem[] = [
  {
    id: 'round',
    name: 'Round Face',
    description: 'Soft curves with similar width and length, fuller cheeks, and a softly rounded jawline.',
    characteristics: ['Equal width and length proportions', 'Softly curved jawline with no sharp angles', 'Fuller cheekbones'],
    recommendedShapes: ['square', 'rectangle', 'cat-eye', 'aviator'],
    avoidShapes: ['round', 'oval'],
    styleTip: 'Choose angular, bold frames with strong horizontal lines to add geometric structure and lengthen facial proportion.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    recommendedProductIds: ['noir-02', 'nova-05', 'arden-09', 'dusk-26']
  },
  {
    id: 'square',
    name: 'Square Face',
    description: 'Prominent, defined jawline with a broad forehead and cheekbones of balanced width.',
    characteristics: ['Chiseled, defined horizontal jawline', 'Wide forehead proportional to jaw', 'Straight facial sides'],
    recommendedShapes: ['round', 'oval', 'aviator'],
    avoidShapes: ['square', 'rectangle'],
    styleTip: 'Opt for fluid round or softened oval silhouettes with slender rims to soften strong jaw contours.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    recommendedProductIds: ['vera-01', 'lune-03', 'sol-06', 'roma-11']
  },
  {
    id: 'oval',
    name: 'Oval Face',
    description: 'Harmoniously balanced proportions with high cheekbones and a gently tapering rounded chin.',
    characteristics: ['Length is roughly 1.5x width', 'Gently tapered forehead and jawline', 'High, balanced cheekbones'],
    recommendedShapes: ['round', 'square', 'rectangle', 'cat-eye', 'aviator', 'oval', 'oversized'],
    avoidShapes: [],
    styleTip: 'The most versatile facial geometry. Nearly all silhouettes look striking—experiment with bold oversized or architectural designs.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    recommendedProductIds: ['vera-01', 'noir-02', 'atlas-04', 'elise-07', 'vela-08']
  },
  {
    id: 'heart',
    name: 'Heart / Inverted Triangle',
    description: 'Broader forehead and temples gently tapering down to a refined, pointed chin and delicate jawline.',
    characteristics: ['Widest at the temples and forehead', 'Prominent cheekbones', 'Narrow, tapered chin'],
    recommendedShapes: ['round', 'oval', 'cat-eye', 'aviator'],
    avoidShapes: ['oversized'],
    styleTip: 'Frames with low-set temples, soft bottom curves, or gentle cat-eye lifts balance forehead width and draw focus to the eyes.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    recommendedProductIds: ['elise-07', 'lune-03', 'lyra-23', 'metis-25']
  },
  {
    id: 'oblong',
    name: 'Oblong / Diamond',
    description: 'Longer facial length with straight cheek lines, or dramatic high cheekbones with narrow forehead and chin.',
    characteristics: ['Distinct facial verticality', 'Defined high cheek structure', 'Slender brow and jawline'],
    recommendedShapes: ['oversized', 'square', 'aviator', 'cat-eye'],
    avoidShapes: ['rectangle'],
    styleTip: 'Taller lenses and broad horizontal browbars break vertical length and create balanced proportion.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    recommendedProductIds: ['vela-08', 'atlas-04', 'solis-28', 'kairo-21']
  }
];
