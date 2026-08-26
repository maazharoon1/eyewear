export type Category = 'optical' | 'sunglasses' | 'blue-light';

export type FrameShape = 'round' | 'square' | 'rectangle' | 'cat-eye' | 'aviator' | 'oval' | 'oversized';

export type FrameColorName = 'black' | 'tortoise' | 'brown' | 'clear' | 'gold' | 'silver' | 'champagne' | 'amber';

export type CollectionName = 'signature' | 'essential' | 'nocturne' | 'lumiere' | 'archive';

export type FrameSize = 'Small' | 'Medium' | 'Large';

export type LensType =
  | 'clear'
  | 'blue-light'
  | 'single-vision'
  | 'progressive'
  | 'polarized-sun'
  | 'photochromic'
  | 'prescription-single'
  | 'prescription-progressive';

export type LensTreatment = 'anti-reflective' | 'scratch-resistant' | 'uv400' | 'high-index';

export interface ProductColorOption {
  name: string;
  code: FrameColorName;
  hex: string;
  images: {
    front: string;
    angle: string;
    model: string;
    detail: string;
  };
}

export interface ProductDimensions {
  lensWidth: number;   // mm, e.g. 52
  bridgeWidth: number; // mm, e.g. 19
  templeLength: number;// mm, e.g. 145
  frameWidth: number;  // mm, e.g. 138
  lensHeight: number;  // mm, e.g. 42
  weight: number;      // grams, e.g. 24
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  frameShape: FrameShape;
  frameColor: FrameColorName;
  collection: CollectionName;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  sku: string;
  subtitle: string;
  description: string;
  story: string;
  features: string[];
  materials: string;
  material?: string;
  dimensions: ProductDimensions;
  sizes: FrameSize[];
  colors: ProductColorOption[];
  isNew?: boolean;
  isBestSeller?: boolean;
  isLimited?: boolean;
  uvProtection?: string;
  genderFit?: 'Unisex' | 'Tailored Slim' | 'Wide Fit';
  frameStyleSvgType?: 'round' | 'square' | 'aviator' | 'cat-eye' | 'rectangle' | 'oval';
}

export interface PrescriptionDetails {
  odSphere?: string;
  odCyl?: string;
  odCylinder?: string;
  odAxis?: string;
  osSphere?: string;
  osCyl?: string;
  osCylinder?: string;
  osAxis?: string;
  pd?: string;
  doctorName?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  selectedColor: ProductColorOption;
  selectedSize: FrameSize;
  lensType: LensType;
  lensPrice: number;
  lensTreatment: LensTreatment[];
  prescriptionDetails?: PrescriptionDetails;
  quantity: number;
  unitPrice: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  fitRating: 'True to Size' | 'Slightly Wide' | 'Slightly Narrow';
  framePurchased: string;
  colorPurchased: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  coverImage: string;
  secondaryImage: string;
  excerpt: string;
  content: Array<{
    type: 'paragraph' | 'heading' | 'quote' | 'image' | 'callout';
    text?: string;
    url?: string;
    caption?: string;
  }>;
  relatedProductIds: string[];
}

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  shippingMethod: 'standard' | 'express' | 'concierge';
  paymentMethod: 'card' | 'apple-pay' | 'klarna';
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
  customer: CustomerDetails;
  trackingNumber: string;
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered';
  estimatedDelivery: string;
}

export type ActiveView = 
  | 'home'
  | 'shop'
  | 'sunglasses'
  | 'optical'
  | 'blue-light'
  | 'collections'
  | 'collection-detail'
  | 'product-detail'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'frame-finder'
  | 'face-guide'
  | 'size-guide'
  | 'about'
  | 'journal'
  | 'journal-detail'
  | 'contact'
  | 'faq';
