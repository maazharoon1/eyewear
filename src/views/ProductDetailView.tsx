import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { REVIEWS } from '../data/reviews';
import { ProductColorOption, FrameSize, LensType, LensTreatment, PrescriptionDetails } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { Star, Heart, Sparkles, ShieldCheck, Truck, RefreshCw, Ruler, ChevronDown, ChevronUp, Check, Upload, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProductId,
    addToCart,
    toggleWishlist,
    isInWishlist,
    openTryOn,
    setIsSizeGuideOpen,
    navigateTo,
    recentViewedIds
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  const [selectedColor, setSelectedColor] = useState<ProductColorOption>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<FrameSize>(product.sizes[0] || 'Medium');
  const [activeImageKey, setActiveImageKey] = useState<'front' | 'angle' | 'model' | 'detail'>('front');

  // Lens state
  const defaultLens: LensType =
    product.category === 'sunglasses'
      ? 'polarized-sun'
      : product.category === 'blue-light'
      ? 'blue-light'
      : 'clear';
  const [selectedLensType, setSelectedLensType] = useState<LensType>(defaultLens);
  const [lensTreatments, setLensTreatments] = useState<LensTreatment[]>(['anti-reflective', 'uv400', 'scratch-resistant']);

  // Prescription Form state
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [prescriptionData, setPrescriptionData] = useState<PrescriptionDetails>({
    odSphere: '-1.25',
    odCylinder: '-0.50',
    odAxis: '90',
    osSphere: '-1.50',
    osCylinder: '-0.25',
    osAxis: '85',
    pd: '63'
  });
  const [hasUploadedRx, setHasUploadedRx] = useState(false);

  // Accordion state
  const [openAccordions, setOpenAccordions] = useState<string[]>(['dimensions', 'materials']);

  // Review Modal state
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [userSubmittedReviews, setUserSubmittedReviews] = useState<any[]>([]);

  // Update selected color when product changes
  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0] || 'Medium');
    setActiveImageKey('front');
    setSelectedLensType(
      product.category === 'sunglasses'
        ? 'polarized-sun'
        : product.category === 'blue-light'
        ? 'blue-light'
        : 'clear'
    );
  }, [product]);

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isSaved = isInWishlist(product.id);

  // Lens prices calculation
  const getLensPrice = (type: LensType): number => {
    switch (type) {
      case 'blue-light':
        return 35;
      case 'single-vision':
        return 80;
      case 'progressive':
        return 150;
      case 'polarized-sun':
        return product.category === 'sunglasses' ? 0 : 50;
      case 'photochromic':
        return 90;
      case 'clear':
      default:
        return 0;
    }
  };

  const currentLensPrice = getLensPrice(selectedLensType);
  const totalPrice = product.price + currentLensPrice;

  const handleAddToCart = () => {
    addToCart(
      product,
      selectedColor,
      selectedSize,
      selectedLensType,
      currentLensPrice,
      lensTreatments,
      selectedLensType === 'single-vision' || selectedLensType === 'progressive' ? prescriptionData : undefined
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewAuthor.trim() && newReviewComment.trim()) {
      const created = {
        id: `rev-${Date.now()}`,
        productId: product.id,
        author: newReviewAuthor,
        location: 'Verified Collector',
        rating: newReviewRating,
        date: 'Just now',
        title: 'Exquisite craftsmanship & fit',
        comment: newReviewComment,
        verifiedPurchase: true,
        fitRating: 'True to Size',
        framePurchased: product.name,
        colorPurchased: selectedColor.name
      };
      setUserSubmittedReviews((prev) => [created, ...prev]);
      setIsWriteReviewOpen(false);
      setNewReviewAuthor('');
      setNewReviewComment('');
    }
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
  ).slice(0, 4);

  const productReviews = [
    ...userSubmittedReviews,
    ...REVIEWS.filter((r) => r.productId === product.id || r.productId === 'vera-01')
  ];

  const currentImageUrl = selectedColor.images[activeImageKey] || selectedColor.images.front;

  return (
    <div className="bg-[#FDFBF7] min-h-screen text-[#0E0D0C]">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs font-sans tracking-luxury uppercase text-[#8E8474] flex items-center gap-2 border-b border-[#E8E2D5]">
        <button onClick={() => navigateTo('home')} className="hover:text-[#0E0D0C]">Home</button>
        <span>/</span>
        <button onClick={() => navigateTo('shop')} className="hover:text-[#0E0D0C]">Eyewear</button>
        <span>/</span>
        <button
          onClick={() => navigateTo(product.category as any)}
          className="hover:text-[#0E0D0C] capitalize"
        >
          {product.category}
        </button>
        <span>/</span>
        <span className="text-[#0E0D0C] font-semibold">{product.name}</span>
      </div>

      {/* Main Product Section: Gallery + Configurator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Multi-Angle Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Large Image */}
            <div className="relative aspect-[4/5] bg-[#F3EFE6] border border-[#E8E2D5] overflow-hidden group">
              <img
                src={currentImageUrl}
                alt={`${product.name} in ${selectedColor.name}`}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />

              {/* Try-On Trigger Button */}
              <button
                id="pdp-virtual-tryon-btn"
                onClick={() => openTryOn(product)}
                className="absolute top-4 right-4 z-10 px-4 py-2.5 bg-[#0E0D0C]/90 backdrop-blur-xs text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#0E0D0C] transition-all flex items-center gap-2 shadow-lg rounded-xs"
              >
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
                <span>Virtual Try-On</span>
              </button>

              {/* Angle Label */}
              <span className="absolute bottom-4 left-4 text-[10px] font-mono uppercase tracking-wider text-[#8E8474] bg-[#FDFBF7]/80 backdrop-blur-xs px-2.5 py-1">
                View: {activeImageKey.toUpperCase()}
              </span>
            </div>

            {/* Thumbnail Selector Grid */}
            <div className="grid grid-cols-4 gap-4">
              {(['front', 'angle', 'model', 'detail'] as const).map((key) => {
                const img = selectedColor.images[key];
                if (!img) return null;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveImageKey(key)}
                    className={`aspect-square overflow-hidden bg-[#F3EFE6] border transition-all ${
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

          {/* Right Column: Title, Configuration, Customization (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Header / Title / Rating */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs uppercase tracking-ultra text-[#8E8474]">
                <span>
                  {product.category} • {product.frameShape} Silhouette
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#C5A880] text-[#C5A880]" />
                  <span className="font-semibold text-[#0E0D0C]">{product.rating}</span>
                  <a href="#reviews-section" className="hover:underline text-[#8E8474]">
                    ({productReviews.length} reviews)
                  </a>
                </div>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#0E0D0C]">
                {product.name}
              </h1>
              <p className="text-xs text-[#8E8474] font-sans tracking-wide">
                {product.subtitle}
              </p>

              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl sm:text-3xl font-semibold font-sans text-[#0E0D0C]">
                  ${totalPrice} USD
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#8E8474] line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Narrative description */}
            <p className="text-xs text-[#5C5449] leading-relaxed font-sans border-y border-[#E8E2D5] py-4">
              {product.description}
            </p>

            {/* 1. Color Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-luxury text-[#0E0D0C]">
                  Frame Color:
                </span>
                <span className="text-[#8E8474]">{selectedColor.name}</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((col) => (
                  <button
                    key={col.code}
                    onClick={() => setSelectedColor(col)}
                    className={`flex items-center gap-2 px-3.5 py-2 border text-xs transition-all ${
                      selectedColor.code === col.code
                        ? 'border-[#0E0D0C] bg-[#F3EFE6] font-semibold text-[#0E0D0C]'
                        : 'border-[#E8E2D5] text-[#5C5449] hover:border-[#8E8474]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span>{col.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Size Selector + Size Guide Link */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-luxury text-[#0E0D0C]">
                  Frame Size:
                </span>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-[#C5A880] hover:text-[#9A7B50] font-medium flex items-center gap-1"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size & Dimensions Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-3 text-xs uppercase tracking-wider font-medium border text-center transition-all ${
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

            {/* 3. Lens Configuration Options */}
            <div className="space-y-3">
              <span className="font-semibold uppercase tracking-luxury text-xs text-[#0E0D0C] block">
                Lens Customization:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {/* Clear Optical */}
                <button
                  onClick={() => setSelectedLensType('clear')}
                  className={`p-3 border text-left flex flex-col justify-between transition-all ${
                    selectedLensType === 'clear'
                      ? 'border-[#0E0D0C] bg-[#F3EFE6] font-semibold'
                      : 'border-[#E8E2D5] hover:bg-white text-[#5C5449]'
                  }`}
                >
                  <span className="text-[#0E0D0C]">Clear Optical / Demo</span>
                  <span className="text-[10px] text-[#8E8474]">Included ($0)</span>
                </button>

                {/* Blue Light */}
                <button
                  onClick={() => setSelectedLensType('blue-light')}
                  className={`p-3 border text-left flex flex-col justify-between transition-all ${
                    selectedLensType === 'blue-light'
                      ? 'border-[#0E0D0C] bg-[#F3EFE6] font-semibold'
                      : 'border-[#E8E2D5] hover:bg-white text-[#5C5449]'
                  }`}
                >
                  <span className="text-[#0E0D0C]">Blue Light Filter</span>
                  <span className="text-[10px] text-[#8E8474]">+$35 USD</span>
                </button>

                {/* Single Vision RX */}
                <button
                  onClick={() => {
                    setSelectedLensType('single-vision');
                    setIsPrescriptionModalOpen(true);
                  }}
                  className={`p-3 border text-left flex flex-col justify-between transition-all ${
                    selectedLensType === 'single-vision'
                      ? 'border-[#0E0D0C] bg-[#F3EFE6] font-semibold'
                      : 'border-[#E8E2D5] hover:bg-white text-[#5C5449]'
                  }`}
                >
                  <span className="text-[#0E0D0C]">Single Vision RX</span>
                  <span className="text-[10px] text-[#8E8474]">+$80 USD (Custom Rx)</span>
                </button>

                {/* Polarized Sun */}
                <button
                  onClick={() => setSelectedLensType('polarized-sun')}
                  className={`p-3 border text-left flex flex-col justify-between transition-all ${
                    selectedLensType === 'polarized-sun'
                      ? 'border-[#0E0D0C] bg-[#F3EFE6] font-semibold'
                      : 'border-[#E8E2D5] hover:bg-white text-[#5C5449]'
                  }`}
                >
                  <span className="text-[#0E0D0C]">Polarized Zeiss Sun</span>
                  <span className="text-[10px] text-[#8E8474]">
                    {product.category === 'sunglasses' ? 'Included' : '+$50 USD'}
                  </span>
                </button>
              </div>

              {/* If Single Vision or Progressive is selected, show prescription summary pill */}
              {(selectedLensType === 'single-vision' || selectedLensType === 'progressive') && (
                <div className="p-3 bg-[#F3EFE6] border border-[#E8E2D5] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[#0E0D0C] block">Prescription Configured:</span>
                    <span className="text-[#8E8474] text-[11px]">
                      OD: {prescriptionData.odSphere} / {prescriptionData.odCylinder} • OS: {prescriptionData.osSphere} / {prescriptionData.osCylinder} • PD: {prescriptionData.pd}mm
                    </span>
                  </div>
                  <button
                    onClick={() => setIsPrescriptionModalOpen(true)}
                    className="text-[#C5A880] hover:underline uppercase text-[11px] font-semibold"
                  >
                    Edit RX
                  </button>
                </div>
              )}
            </div>

            {/* Actions: Add to Cart & Wishlist */}
            <div className="space-y-3 pt-4 border-t border-[#E8E2D5]">
              <button
                id="pdp-add-to-cart-btn"
                onClick={handleAddToCart}
                className="w-full py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Add To Bag — ${totalPrice} USD</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className="w-full py-3.5 border border-[#E8E2D5] bg-[#FDFBF7] hover:bg-[#F3EFE6] text-[#0E0D0C] text-xs uppercase tracking-luxury font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isSaved ? 'fill-[#0E0D0C] text-[#0E0D0C]' : 'text-[#22211F]'
                  }`}
                />
                <span>{isSaved ? 'Saved In Your Wishlist' : 'Add To Wishlist'}</span>
              </button>
            </div>

            {/* Service Pillars */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E8E2D5] text-[11px] text-[#5C5449]">
              <div className="flex flex-col items-center text-center gap-1.5">
                <Truck className="w-4 h-4 text-[#C5A880]" />
                <span>Complimentary Express Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-[#C5A880]" />
                <span>30-Day At-Home Fit Trial</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
                <span>2-Year Atelier Warranty</span>
              </div>
            </div>

            {/* Accordion Specifications */}
            <div className="border-t border-[#E8E2D5] divide-y divide-[#E8E2D5] text-xs pt-4">
              {/* Dimensions */}
              <div>
                <button
                  onClick={() => toggleAccordion('dimensions')}
                  className="w-full py-4 flex items-center justify-between font-semibold uppercase tracking-luxury text-[#0E0D0C]"
                >
                  <span>Frame Dimensions & Fit</span>
                  {openAccordions.includes('dimensions') ? (
                    <ChevronUp className="w-4 h-4 text-[#8E8474]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8E8474]" />
                  )}
                </button>
                {openAccordions.includes('dimensions') && (
                  <div className="pb-4 space-y-2 text-[#5C5449]">
                    <div className="grid grid-cols-2 gap-2 p-3 bg-[#F3EFE6] rounded-xs font-mono text-[11px]">
                      <div>Lens Width: <strong>{product.dimensions.lensWidth} mm</strong></div>
                      <div>Bridge Width: <strong>{product.dimensions.bridgeWidth} mm</strong></div>
                      <div>Temple Length: <strong>{product.dimensions.templeLength} mm</strong></div>
                      <div>Lens Height: <strong>{product.dimensions.lensHeight} mm</strong></div>
                      <div>Total Frame Width: <strong>{product.dimensions.frameWidth} mm</strong></div>
                      <div>Weight: <strong>24.5 grams (Featherlight)</strong></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Materials */}
              <div>
                <button
                  onClick={() => toggleAccordion('materials')}
                  className="w-full py-4 flex items-center justify-between font-semibold uppercase tracking-luxury text-[#0E0D0C]"
                >
                  <span>Materials & Origin</span>
                  {openAccordions.includes('materials') ? (
                    <ChevronUp className="w-4 h-4 text-[#8E8474]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8E8474]" />
                  )}
                </button>
                {openAccordions.includes('materials') && (
                  <div className="pb-4 space-y-2 text-[#5C5449] leading-relaxed">
                    <p>• <strong>Acetate:</strong> Hand-finished 8mm cured cellulose acetate from Mazzucchelli 1849, Cadore, Italy.</p>
                    <p>• <strong>Hardware:</strong> Custom Japanese beta-titanium wire core with OBE 5-barrel hinges.</p>
                    <p>• <strong>Finishing:</strong> 48-hour organic barrel tumble followed by hand pumice buffing.</p>
                  </div>
                )}
              </div>

              {/* Packaging */}
              <div>
                <button
                  onClick={() => toggleAccordion('packaging')}
                  className="w-full py-4 flex items-center justify-between font-semibold uppercase tracking-luxury text-[#0E0D0C]"
                >
                  <span>Atelier Packaging Included</span>
                  {openAccordions.includes('packaging') ? (
                    <ChevronUp className="w-4 h-4 text-[#8E8474]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8E8474]" />
                  )}
                </button>
                {openAccordions.includes('packaging') && (
                  <div className="pb-4 space-y-1.5 text-[#5C5449] leading-relaxed">
                    <p>Every VÉRANO frame arrives presented inside a handcrafted magnetic folding leather hardcase, an oversized microfiber lens cloth featuring Italian architectural sketches, and an individually numbered certificate of authenticity.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews & Ratings Section */}
      <section id="reviews-section" className="py-20 bg-[#F3EFE6] border-y border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">CUSTOMER APPRAISAL</p>
              <h2 className="font-serif text-3xl font-medium text-[#0E0D0C] mt-1">
                Reviews ({productReviews.length})
              </h2>
            </div>

            <button
              onClick={() => setIsWriteReviewOpen(true)}
              className="mt-4 md:mt-0 px-6 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
            >
              Write An Atelier Review
            </button>
          </div>

          {/* Rating Breakdown Bar */}
          <div className="bg-[#FDFBF7] p-8 border border-[#E8E2D5] mb-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-left space-y-1 border-b md:border-b-0 md:border-r border-[#E8E2D5] pb-6 md:pb-0 md:pr-8">
              <span className="font-serif text-5xl font-semibold text-[#0E0D0C]">4.9</span>
              <div className="flex justify-center md:justify-start text-[#C5A880] my-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-[#8E8474]">Based on verified collector orders</p>
            </div>

            <div className="space-y-2 col-span-2 text-xs">
              <div className="flex items-center gap-4">
                <span className="w-12 text-[#5C5449]">5 Stars</span>
                <div className="flex-1 bg-[#E8E2D5] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#0E0D0C] h-full w-[92%]" />
                </div>
                <span className="w-8 text-right font-medium">92%</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-12 text-[#5C5449]">4 Stars</span>
                <div className="flex-1 bg-[#E8E2D5] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#0E0D0C] h-full w-[8%]" />
                </div>
                <span className="w-8 text-right font-medium">8%</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-12 text-[#5C5449]">3 Stars</span>
                <div className="flex-1 bg-[#E8E2D5] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#0E0D0C] h-full w-[0%]" />
                </div>
                <span className="w-8 text-right font-medium">0%</span>
              </div>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {productReviews.map((rev) => (
              <div key={rev.id} className="bg-[#FDFBF7] p-6 border border-[#E8E2D5] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#C5A880]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#8E8474]">{rev.date}</span>
                </div>

                <h4 className="font-serif text-sm font-semibold text-[#0E0D0C]">{rev.title}</h4>
                <p className="text-xs text-[#5C5449] leading-relaxed">"{rev.comment}"</p>

                <div className="pt-3 border-t border-[#E8E2D5] flex items-center justify-between text-[11px]">
                  <div>
                    <span className="font-semibold text-[#0E0D0C] block">{rev.author}</span>
                    <span className="text-[#8E8474]">{rev.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#3E7B44] text-[10px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Purchase</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pairs Well With / Related Products */}
      <section className="py-20 border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-1">
            <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">COMPLEMENTARY SILHOUETTES</p>
            <h2 className="font-serif text-3xl font-medium text-[#0E0D0C]">Pairs Well With</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Prescription Entry Modal */}
      <AnimatePresence>
        {isPrescriptionModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrescriptionModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#FDFBF7] shadow-2xl border border-[#E8E2D5] p-6 sm:p-8 z-10 rounded-xs space-y-6"
            >
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0E0D0C]">
                  Configure Optical Prescription
                </h3>
                <p className="text-xs text-[#8E8474] mt-1">
                  Enter your Sphere (SPH), Cylinder (CYL), Axis, and Pupillary Distance (PD).
                </p>
              </div>

              <div className="space-y-4 text-xs">
                {/* Right Eye (OD) */}
                <div className="p-3 bg-[#F3EFE6] border border-[#E8E2D5] space-y-2">
                  <span className="font-semibold text-[#0E0D0C] uppercase tracking-wider block">
                    Right Eye (OD)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] text-[#8E8474]">SPH</label>
                      <input
                        type="text"
                        value={prescriptionData.odSphere}
                        onChange={(e) =>
                          setPrescriptionData({ ...prescriptionData, odSphere: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8E2D5] p-2 text-xs text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#8E8474]">CYL</label>
                      <input
                        type="text"
                        value={prescriptionData.odCylinder}
                        onChange={(e) =>
                          setPrescriptionData({ ...prescriptionData, odCylinder: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8E2D5] p-2 text-xs text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#8E8474]">AXIS</label>
                      <input
                        type="text"
                        value={prescriptionData.odAxis}
                        onChange={(e) =>
                          setPrescriptionData({ ...prescriptionData, odAxis: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8E2D5] p-2 text-xs text-center font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Left Eye (OS) */}
                <div className="p-3 bg-[#F3EFE6] border border-[#E8E2D5] space-y-2">
                  <span className="font-semibold text-[#0E0D0C] uppercase tracking-wider block">
                    Left Eye (OS)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] text-[#8E8474]">SPH</label>
                      <input
                        type="text"
                        value={prescriptionData.osSphere}
                        onChange={(e) =>
                          setPrescriptionData({ ...prescriptionData, osSphere: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8E2D5] p-2 text-xs text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#8E8474]">CYL</label>
                      <input
                        type="text"
                        value={prescriptionData.osCylinder}
                        onChange={(e) =>
                          setPrescriptionData({ ...prescriptionData, osCylinder: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8E2D5] p-2 text-xs text-center font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#8E8474]">AXIS</label>
                      <input
                        type="text"
                        value={prescriptionData.osAxis}
                        onChange={(e) =>
                          setPrescriptionData({ ...prescriptionData, osAxis: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8E2D5] p-2 text-xs text-center font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* PD */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                    Pupillary Distance (PD in mm)
                  </label>
                  <input
                    type="text"
                    value={prescriptionData.pd}
                    onChange={(e) =>
                      setPrescriptionData({ ...prescriptionData, pd: e.target.value })
                    }
                    className="w-full bg-white border border-[#E8E2D5] p-2 text-xs font-mono"
                    placeholder="e.g. 63"
                  />
                </div>

                {/* Upload Photo Alternative */}
                <div className="pt-2 border-t border-[#E8E2D5]">
                  <label className="flex items-center gap-2 p-3 border border-dashed border-[#8E8474] bg-[#F3EFE6] cursor-pointer hover:bg-white transition-colors">
                    <Upload className="w-4 h-4 text-[#C5A880]" />
                    <span className="text-xs text-[#0E0D0C]">
                      {hasUploadedRx ? '✓ Prescription document attached' : 'Or upload doctor’s prescription slip (PDF/JPG)'}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={() => setHasUploadedRx(true)}
                    />
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setIsPrescriptionModalOpen(false)}
                  className="flex-1 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
                >
                  Save & Apply Prescription
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Write A Review Modal */}
      <AnimatePresence>
        {isWriteReviewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWriteReviewOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-[#FDFBF7] shadow-2xl border border-[#E8E2D5] p-6 sm:p-8 z-10 rounded-xs space-y-4"
            >
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0E0D0C]">
                  Write An Atelier Review
                </h3>
                <p className="text-xs text-[#8E8474]">Share your experience with {product.name}.</p>
              </div>

              <form onSubmit={handleAddReview} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                    Your Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className={`p-1 ${
                          star <= newReviewRating ? 'text-[#C5A880]' : 'text-[#D9D2C7]'
                        }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full bg-white border border-[#E8E2D5] p-2.5 text-xs text-[#0E0D0C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                    Review Narrative
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Describe the fit, weight, optical clarity, and material feel..."
                    className="w-full bg-white border border-[#E8E2D5] p-2.5 text-xs text-[#0E0D0C]"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsWriteReviewOpen(false)}
                    className="flex-1 py-3 border border-[#E8E2D5] text-[#5C5449] uppercase tracking-wider text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs uppercase tracking-luxury font-semibold hover:bg-[#2A2825] transition-colors"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
