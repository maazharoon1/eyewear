import React, { useState } from 'react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { Heart, Star, Sparkles, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  aspectRatio?: 'editorial' | 'square' | 'portrait';
  showCategoryBadge?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  aspectRatio = 'editorial',
  showCategoryBadge = true
}) => {
  const {
    openProductDetail,
    openQuickView,
    openTryOn,
    toggleWishlist,
    isInWishlist,
    addToCart
  } = useStore();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeColor = product.colors[selectedColorIndex] || product.colors[0];
  const isSaved = isInWishlist(product.id);

  // Primary image is front angle; hover image is angle or model shot
  const primaryImage = activeColor.images.front;
  const hoverImage = activeColor.images.model || activeColor.images.angle || activeColor.images.detail;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultLensType = product.category === 'sunglasses' ? 'polarized-sun' : product.category === 'blue-light' ? 'blue-light' : 'clear';
    addToCart(
      product,
      activeColor,
      product.sizes[0] || 'Medium',
      defaultLensType,
      0,
      ['anti-reflective', 'uv400']
    );
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    openQuickView(product);
  };

  const handleTryOn = (e: React.MouseEvent) => {
    e.stopPropagation();
    openTryOn(product);
  };

  const aspectClass =
    aspectRatio === 'portrait'
      ? 'aspect-[3/4]'
      : aspectRatio === 'square'
      ? 'aspect-square'
      : 'aspect-[4/5]';

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => openProductDetail(product.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-[#FDFBF7] cursor-pointer transition-all duration-300"
    >
      {/* Product Image Container */}
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#F3EFE6] border border-[#E8E2D5]/70`}>
        {/* Primary Image */}
        <img
          src={primaryImage}
          alt={`${product.name} - ${activeColor.name}`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
            isHovered ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {/* Alternate / Model Image on Hover */}
        <img
          src={hoverImage}
          alt={`${product.name} lifestyle`}
          loading="lazy"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
            isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          }`}
        />

        {/* Top Badges (Category / New / Limited / Best Seller) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isLimited && (
            <span className="px-2.5 py-0.5 bg-[#0E0D0C] text-[#FDFBF7] text-[9px] font-sans tracking-ultra uppercase font-semibold">
              Limited Edition
            </span>
          )}
          {product.isNew && !product.isLimited && (
            <span className="px-2.5 py-0.5 bg-[#C5A880] text-[#0E0D0C] text-[9px] font-sans tracking-ultra uppercase font-semibold">
              New Arrival
            </span>
          )}
          {product.isBestSeller && !product.isNew && !product.isLimited && (
            <span className="px-2.5 py-0.5 bg-[#FDFBF7]/90 text-[#0E0D0C] border border-[#E8E2D5] text-[9px] font-sans tracking-ultra uppercase font-semibold">
              Signature
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#FDFBF7]/80 backdrop-blur-xs border border-[#E8E2D5] flex items-center justify-center text-[#22211F] hover:text-[#C5A880] hover:bg-[#FDFBF7] transition-all shadow-2xs focus:outline-none"
        >
          <Heart
            className={`w-4 h-4 transition-all ${
              isSaved ? 'fill-[#0E0D0C] text-[#0E0D0C]' : 'text-[#22211F]'
            }`}
          />
        </button>

        {/* Hover Action Bar: Quick View & Virtual Try-On */}
        <div
          className={`absolute bottom-3 inset-x-3 z-10 flex gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <button
            onClick={handleQuickView}
            className="flex-1 py-2 bg-[#FDFBF7]/95 backdrop-blur-xs text-[#0E0D0C] border border-[#E8E2D5] text-[10px] font-sans tracking-luxury uppercase font-semibold hover:bg-[#0E0D0C] hover:text-[#FDFBF7] transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            onClick={handleTryOn}
            className="px-3 py-2 bg-[#0E0D0C]/90 backdrop-blur-xs text-[#FDFBF7] text-[10px] font-sans tracking-luxury uppercase font-semibold hover:bg-[#0E0D0C] transition-colors flex items-center justify-center gap-1 shadow-xs"
            title="Try on in AR / Live Camera"
          >
            <Sparkles className="w-3 h-3 text-[#C5A880]" />
            <span className="hidden sm:inline">Try On</span>
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="pt-4 pb-2 flex flex-col space-y-1.5">
        {/* Category & Shape Info */}
        <div className="flex items-center justify-between text-[10px] uppercase tracking-ultra text-[#8E8474]">
          <span>
            {product.category === 'sunglasses'
              ? 'Sunglasses'
              : product.category === 'blue-light'
              ? 'Blue Light'
              : 'Optical Frame'}{' '}
            • {product.frameShape}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-[#C5A880] text-[#C5A880]" />
            <span className="font-medium text-[#22211F]">{product.rating}</span>
          </div>
        </div>

        {/* Product Title */}
        <h3 className="font-serif text-base tracking-wide text-[#0E0D0C] font-semibold group-hover:text-[#9A7B50] transition-colors">
          {product.name}
        </h3>

        {/* Subtitle / Silhouette description */}
        <p className="text-xs text-[#8E8474] font-sans line-clamp-1">
          {product.subtitle}
        </p>

        {/* Price & Color Swatches */}
        <div className="pt-1 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#0E0D0C] font-sans">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8E8474] line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {product.colors.map((color, idx) => (
              <button
                key={color.code}
                onClick={() => setSelectedColorIndex(idx)}
                onMouseEnter={() => setSelectedColorIndex(idx)}
                aria-label={`Select color ${color.name}`}
                title={color.name}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  selectedColorIndex === idx
                    ? 'border-[#0E0D0C] scale-125 ring-1 ring-[#0E0D0C]/30'
                    : 'border-black/20 hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
