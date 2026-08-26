import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductColorOption, FrameSize, LensType, LensTreatment } from '../../types';
import { X, Star, Sparkles, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const QuickViewModal: React.FC = () => {
  const {
    isQuickViewOpen,
    setIsQuickViewOpen,
    quickViewProduct,
    openProductDetail,
    openTryOn,
    addToCart,
    toggleWishlist,
    isInWishlist
  } = useStore();

  if (!isQuickViewOpen || !quickViewProduct) return null;

  const product = quickViewProduct;
  const [selectedColor, setSelectedColor] = useState<ProductColorOption>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<FrameSize>(product.sizes[0] || 'Medium');
  const [activeImageKey, setActiveImageKey] = useState<'front' | 'angle' | 'model' | 'detail'>('front');

  const defaultLens: LensType =
    product.category === 'sunglasses'
      ? 'polarized-sun'
      : product.category === 'blue-light'
      ? 'blue-light'
      : 'clear';
  const [selectedLensType, setSelectedLensType] = useState<LensType>(defaultLens);
  const [lensPrice, setLensPrice] = useState<number>(0);

  const isSaved = isInWishlist(product.id);

  const handleLensChange = (type: LensType, price: number) => {
    setSelectedLensType(type);
    setLensPrice(price);
  };

  const handleAddToCart = () => {
    const treatments: LensTreatment[] = ['anti-reflective', 'uv400'];
    addToCart(
      product,
      selectedColor,
      selectedSize,
      selectedLensType,
      lensPrice,
      treatments
    );
    setIsQuickViewOpen(false);
  };

  const currentImageUrl =
    selectedColor.images[activeImageKey] || selectedColor.images.front;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsQuickViewOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#FDFBF7] shadow-2xl border border-[#E8E2D5] z-10 overflow-hidden flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            onClick={() => setIsQuickViewOpen(false)}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 p-2 text-[#0E0D0C] hover:text-[#8E8474] bg-[#FDFBF7]/80 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Gallery (50%) */}
          <div className="w-full md:w-1/2 p-6 bg-[#F3EFE6] flex flex-col justify-between border-r border-[#E8E2D5]">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-white/40 border border-[#E8E2D5]">
              <img
                src={currentImageUrl}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-300"
              />
              <button
                onClick={() => {
                  setIsQuickViewOpen(false);
                  openTryOn(product);
                }}
                className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#0E0D0C] text-[#FDFBF7] text-[10px] uppercase tracking-luxury font-medium flex items-center gap-1.5 shadow-md hover:bg-[#2A2825] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Virtual Try-On</span>
              </button>
            </div>

            {/* Thumbnail Selectors */}
            <div className="grid grid-cols-4 gap-2 mt-4">
              {(['front', 'angle', 'model', 'detail'] as const).map((key) => {
                const img = selectedColor.images[key];
                if (!img) return null;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveImageKey(key)}
                    className={`aspect-square overflow-hidden border transition-all ${
                      activeImageKey === key
                        ? 'border-[#0E0D0C] ring-1 ring-[#0E0D0C]'
                        : 'border-[#E8E2D5] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={key} className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Product Info (50%) */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto max-h-[80vh] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category and Rating */}
              <div className="flex items-center justify-between text-[11px] uppercase tracking-ultra text-[#8E8474]">
                <span>
                  {product.category} • {product.frameShape}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#C5A880] text-[#C5A880]" />
                  <span className="font-medium text-[#0E0D0C]">{product.rating}</span>
                  <span className="text-[#8E8474]">({product.reviewCount})</span>
                </div>
              </div>

              {/* Title & Price */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0E0D0C]">
                  {product.name}
                </h2>
                <p className="text-xs text-[#8E8474] font-sans mt-0.5">
                  {product.subtitle}
                </p>
                <div className="text-xl font-semibold text-[#0E0D0C] font-sans mt-2">
                  ${product.price + lensPrice}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-[#5C5449] leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="space-y-2 pt-2 border-t border-[#E8E2D5]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0E0D0C]">Frame Color:</span>
                  <span className="text-[#8E8474]">{selectedColor.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {product.colors.map((col) => (
                    <button
                      key={col.code}
                      onClick={() => setSelectedColor(col)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 border text-xs transition-all ${
                        selectedColor.code === col.code
                          ? 'border-[#0E0D0C] bg-[#F3EFE6] font-medium'
                          : 'border-[#E8E2D5] text-[#8E8474] hover:border-[#8E8474]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2 pt-2 border-t border-[#E8E2D5]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0E0D0C]">Size:</span>
                  <span className="text-[#8E8474]">{selectedSize} ({product.dimensions.lensWidth}mm lens width)</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-2 text-xs uppercase tracking-wider font-medium border text-center transition-all ${
                        selectedSize === sz
                          ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7]'
                          : 'border-[#E8E2D5] text-[#22211F] hover:bg-[#F3EFE6]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Lens Selection (Optical / Blue Light) */}
              {product.category !== 'sunglasses' && (
                <div className="space-y-2 pt-2 border-t border-[#E8E2D5]">
                  <span className="text-xs font-medium text-[#0E0D0C]">Lens Configuration:</span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => handleLensChange('clear', 0)}
                      className={`p-2.5 border text-left flex flex-col justify-between transition-all ${
                        selectedLensType === 'clear'
                          ? 'border-[#0E0D0C] bg-[#F3EFE6]'
                          : 'border-[#E8E2D5] hover:bg-white'
                      }`}
                    >
                      <span className="font-medium">Clear Optical</span>
                      <span className="text-[10px] text-[#8E8474]">Included</span>
                    </button>

                    <button
                      onClick={() => handleLensChange('blue-light', 35)}
                      className={`p-2.5 border text-left flex flex-col justify-between transition-all ${
                        selectedLensType === 'blue-light'
                          ? 'border-[#0E0D0C] bg-[#F3EFE6]'
                          : 'border-[#E8E2D5] hover:bg-white'
                      }`}
                    >
                      <span className="font-medium">Blue Light Filter</span>
                      <span className="text-[10px] text-[#8E8474]">+$35 USD</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#E8E2D5] space-y-3">
              <button
                id="quickview-add-to-cart"
                onClick={handleAddToCart}
                className="w-full py-3.5 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
              >
                Add To Cart — ${product.price + lensPrice}
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="text-[#5C5449] hover:text-[#0E0D0C] transition-colors"
                >
                  {isSaved ? '♥ Saved to Wishlist' : '♡ Add to Wishlist'}
                </button>

                <button
                  onClick={() => {
                    setIsQuickViewOpen(false);
                    openProductDetail(product.id);
                  }}
                  className="text-[#C5A880] hover:text-[#9A7B50] font-medium flex items-center gap-1"
                >
                  <span>Full Specifications & Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
