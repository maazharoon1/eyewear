import React, { useState, useMemo } from 'react';
import { Product, FrameShape, FrameColorName, CollectionName, Category } from '../../types';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, ChevronDown, X, Grid3X3, LayoutGrid, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductGridProps {
  products: Product[];
  initialCategory?: Category | 'all' | 'new-arrivals' | 'best-sellers';
  initialCollection?: CollectionName;
  initialShape?: FrameShape;
  pageTitle?: string;
  pageSubtitle?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  initialCategory = 'all',
  initialCollection,
  initialShape,
  pageTitle,
  pageSubtitle
}) => {
  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all' | 'new-arrivals' | 'best-sellers'>(initialCategory);
  const [selectedShapes, setSelectedShapes] = useState<FrameShape[]>(initialShape ? [initialShape] : []);
  const [selectedColors, setSelectedColors] = useState<FrameColorName[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<CollectionName[]>(initialCollection ? [initialCollection] : []);
  const [sortBy, setSortBy] = useState<'featured' | 'best-selling' | 'newest' | 'price-low' | 'price-high' | 'rating'>('featured');

  // UI state
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [gridColumns, setGridColumns] = useState<3 | 4>(3);

  // Available options
  const SHAPE_OPTIONS: { label: string; value: FrameShape }[] = [
    { label: 'Round', value: 'round' },
    { label: 'Square', value: 'square' },
    { label: 'Rectangle', value: 'rectangle' },
    { label: 'Cat-Eye', value: 'cat-eye' },
    { label: 'Aviator', value: 'aviator' },
    { label: 'Oval', value: 'oval' },
    { label: 'Oversized', value: 'oversized' }
  ];

  const COLOR_OPTIONS: { label: string; value: FrameColorName; hex: string }[] = [
    { label: 'Black', value: 'black', hex: '#111111' },
    { label: 'Tortoise', value: 'tortoise', hex: '#5c3a21' },
    { label: 'Brown', value: 'brown', hex: '#63422d' },
    { label: 'Clear', value: 'clear', hex: '#E8E5DF' },
    { label: 'Gold', value: 'gold', hex: '#C5A880' },
    { label: 'Silver', value: 'silver', hex: '#CCCCCC' },
    { label: 'Champagne', value: 'champagne', hex: '#E2D5BE' },
    { label: 'Amber', value: 'amber', hex: '#C68B45' }
  ];

  const PRICE_OPTIONS = [
    { label: 'Under $150', value: 'under-150', min: 0, max: 150 },
    { label: '$150 – $200', value: '150-200', min: 150, max: 200 },
    { label: '$200 – $250', value: '200-250', min: 200, max: 250 },
    { label: '$250+', value: '250-plus', min: 250, max: 9999 }
  ];

  const COLLECTION_OPTIONS: { label: string; value: CollectionName }[] = [
    { label: 'Signature', value: 'signature' },
    { label: 'Essential', value: 'essential' },
    { label: 'Nocturne', value: 'nocturne' },
    { label: 'Lumière', value: 'lumiere' },
    { label: 'Archive', value: 'archive' }
  ];

  // Toggle helpers
  const toggleShape = (shape: FrameShape) => {
    setSelectedShapes((prev) =>
      prev.includes(shape) ? prev.filter((s) => s !== shape) : [...prev, shape]
    );
  };

  const toggleColor = (color: FrameColorName) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const togglePriceRange = (range: string) => {
    setSelectedPriceRanges((prev) =>
      prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]
    );
  };

  const toggleCollection = (col: CollectionName) => {
    setSelectedCollections((prev) =>
      prev.includes(col) ? prev.filter((c) => c !== col) : [...prev, col]
    );
  };

  const clearAllFilters = () => {
    setSelectedShapes([]);
    setSelectedColors([]);
    setSelectedPriceRanges([]);
    setSelectedCollections([]);
    setSelectedCategory('all');
  };

  const hasActiveFilters =
    selectedShapes.length > 0 ||
    selectedColors.length > 0 ||
    selectedPriceRanges.length > 0 ||
    selectedCollections.length > 0 ||
    selectedCategory !== 'all';

  // Filter and Sort calculation
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      // Category filter
      if (selectedCategory === 'new-arrivals' && !prod.isNew) return false;
      if (selectedCategory === 'best-sellers' && !prod.isBestSeller) return false;
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'new-arrivals' &&
        selectedCategory !== 'best-sellers' &&
        prod.category !== selectedCategory
      ) {
        return false;
      }

      // Shape filter
      if (selectedShapes.length > 0 && !selectedShapes.includes(prod.frameShape)) {
        return false;
      }

      // Color filter (checks product primary color or any available color variation)
      if (selectedColors.length > 0) {
        const hasMatchingColor =
          selectedColors.includes(prod.frameColor) ||
          prod.colors.some((c) => selectedColors.includes(c.code));
        if (!hasMatchingColor) return false;
      }

      // Price filter
      if (selectedPriceRanges.length > 0) {
        const matchesPrice = selectedPriceRanges.some((rangeKey) => {
          const opt = PRICE_OPTIONS.find((o) => o.value === rangeKey);
          if (!opt) return false;
          return prod.price >= opt.min && prod.price < opt.max;
        });
        if (!matchesPrice) return false;
      }

      // Collection filter
      if (selectedCollections.length > 0 && !selectedCollections.includes(prod.collection)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sortBy === 'best-selling') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      // default: featured
      return 0;
    });
  }, [products, selectedCategory, selectedShapes, selectedColors, selectedPriceRanges, selectedCollections, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Editorial Header Banner if provided */}
      {pageTitle && (
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
            VÉRANO CATALOGUE
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#0E0D0C]">
            {pageTitle}
          </h1>
          {pageSubtitle && (
            <p className="text-sm text-[#5C5449] font-sans max-w-xl mx-auto leading-relaxed">
              {pageSubtitle}
            </p>
          )}
        </div>
      )}

      {/* Category Tabs Pill Navigation */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 gap-2 scrollbar-none border-b border-[#E8E2D5]">
        {[
          { label: 'All Eyewear', value: 'all' },
          { label: 'Optical Frames', value: 'optical' },
          { label: 'Sunglasses', value: 'sunglasses' },
          { label: 'Blue Light', value: 'blue-light' },
          { label: 'New Arrivals', value: 'new-arrivals' },
          { label: 'Best Sellers', value: 'best-sellers' }
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setSelectedCategory(tab.value as any)}
            className={`px-4 py-2 text-xs font-sans tracking-luxury uppercase whitespace-nowrap transition-all ${
              selectedCategory === tab.value
                ? 'bg-[#0E0D0C] text-[#FDFBF7] font-semibold'
                : 'bg-transparent text-[#5C5449] hover:text-[#0E0D0C] hover:bg-[#F3EFE6]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter and Sorting Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-6 border-b border-[#E8E2D5] text-xs">
        {/* Left: Filter Toggle & Results Count */}
        <div className="flex items-center gap-4">
          <button
            id="filter-drawer-toggle-btn"
            onClick={() => setIsFilterDrawerOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 border border-[#0E0D0C] bg-[#FDFBF7] hover:bg-[#0E0D0C] hover:text-[#FDFBF7] text-[#0E0D0C] tracking-luxury uppercase font-medium transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="w-4 h-4 rounded-full bg-[#C5A880] text-[#0E0D0C] text-[10px] font-bold flex items-center justify-center">
                {selectedShapes.length + selectedColors.length + selectedPriceRanges.length + selectedCollections.length}
              </span>
            )}
          </button>

          <span className="text-[#8E8474]">
            Showing <strong className="text-[#0E0D0C]">{filteredProducts.length}</strong> styles
          </span>
        </div>

        {/* Right: Grid Layout Switcher & Sort Selector */}
        <div className="flex items-center gap-4">
          {/* Grid Layout toggle (desktop only) */}
          <div className="hidden lg:flex items-center gap-1 border border-[#E8E2D5] p-1 bg-[#F3EFE6]/50">
            <button
              onClick={() => setGridColumns(3)}
              aria-label="3-Column Editorial Grid"
              className={`p-1.5 transition-colors ${gridColumns === 3 ? 'bg-[#FDFBF7] text-[#0E0D0C] shadow-2xs' : 'text-[#8E8474] hover:text-[#0E0D0C]'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setGridColumns(4)}
              aria-label="4-Column Compact Grid"
              className={`p-1.5 transition-colors ${gridColumns === 4 ? 'bg-[#FDFBF7] text-[#0E0D0C] shadow-2xs' : 'text-[#8E8474] hover:text-[#0E0D0C]'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="relative flex items-center">
            <label htmlFor="catalog-sort" className="sr-only">Sort by</label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="appearance-none bg-[#FDFBF7] border border-[#E8E2D5] px-3.5 py-2 pr-8 text-xs text-[#0E0D0C] uppercase tracking-wider font-medium focus:outline-none focus:border-[#0E0D0C] cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="best-selling">Sort: Best Selling</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-low">Sort: Price Low to High</option>
              <option value="price-high">Sort: Price High to Low</option>
              <option value="rating">Sort: Customer Rating</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#8E8474]" />
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-[11px] uppercase tracking-wider text-[#8E8474]">Active Filters:</span>
          {selectedShapes.map((shape) => (
            <button
              key={shape}
              onClick={() => toggleShape(shape)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3EFE6] text-[11px] uppercase tracking-wider text-[#22211F] hover:bg-[#E8E2D5]"
            >
              <span>{shape}</span>
              <X className="w-3 h-3 text-[#8E8474]" />
            </button>
          ))}
          {selectedColors.map((color) => (
            <button
              key={color}
              onClick={() => toggleColor(color)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3EFE6] text-[11px] uppercase tracking-wider text-[#22211F] hover:bg-[#E8E2D5]"
            >
              <span>{color}</span>
              <X className="w-3 h-3 text-[#8E8474]" />
            </button>
          ))}
          {selectedPriceRanges.map((rangeKey) => {
            const opt = PRICE_OPTIONS.find((o) => o.value === rangeKey);
            return (
              <button
                key={rangeKey}
                onClick={() => togglePriceRange(rangeKey)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3EFE6] text-[11px] uppercase tracking-wider text-[#22211F] hover:bg-[#E8E2D5]"
              >
                <span>{opt?.label}</span>
                <X className="w-3 h-3 text-[#8E8474]" />
              </button>
            );
          })}
          {selectedCollections.map((col) => (
            <button
              key={col}
              onClick={() => toggleCollection(col)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3EFE6] text-[11px] uppercase tracking-wider text-[#22211F] hover:bg-[#E8E2D5]"
            >
              <span>Collection: {col}</span>
              <X className="w-3 h-3 text-[#8E8474]" />
            </button>
          ))}
          <button
            onClick={clearAllFilters}
            className="text-[11px] uppercase tracking-wider text-[#9A7B50] hover:underline ml-2"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Grid Content */}
      {filteredProducts.length > 0 ? (
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            gridColumns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-x-6 gap-y-12`}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 max-w-md mx-auto">
          <p className="font-serif text-2xl text-[#0E0D0C]">No frames match your exact filter criteria</p>
          <p className="text-xs text-[#8E8474]">
            Try relaxing your shape or color selections to explore our broader eyewear archive.
          </p>
          <button
            onClick={clearAllFilters}
            className="px-6 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Filter Slide-Out Drawer */}
      <AnimatePresence>
        {isFilterDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-[#FDFBF7] z-50 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#E8E2D5] flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#0E0D0C]">Refine Eyewear</h3>
                  <p className="text-[11px] text-[#8E8474] uppercase tracking-wider">
                    {filteredProducts.length} matching styles
                  </p>
                </div>
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="p-2 text-[#0E0D0C] hover:text-[#8E8474]"
                  aria-label="Close filter drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filter Sections */}
              <div className="p-6 space-y-8 flex-1 overflow-y-auto">
                {/* 1. Frame Shape */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C]">
                    Frame Shape
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {SHAPE_OPTIONS.map((shape) => {
                      const isSelected = selectedShapes.includes(shape.value);
                      return (
                        <button
                          key={shape.value}
                          onClick={() => toggleShape(shape.value)}
                          className={`px-3 py-2 text-xs border text-left flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7] font-semibold'
                              : 'border-[#E8E2D5] text-[#22211F] hover:bg-[#F3EFE6]'
                          }`}
                        >
                          <span>{shape.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Frame Color */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C]">
                    Frame Color Tone
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {COLOR_OPTIONS.map((color) => {
                      const isSelected = selectedColors.includes(color.value);
                      return (
                        <button
                          key={color.value}
                          onClick={() => toggleColor(color.value)}
                          className={`px-3 py-2 text-xs border text-left flex items-center gap-2.5 transition-colors ${
                            isSelected
                              ? 'border-[#0E0D0C] bg-[#F3EFE6] font-semibold'
                              : 'border-[#E8E2D5] text-[#22211F] hover:bg-[#F3EFE6]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span className="flex-1">{color.label}</span>
                          {isSelected && <Check className="w-3 h-3 text-[#0E0D0C]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Price Range */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C]">
                    Price Range (USD)
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {PRICE_OPTIONS.map((range) => {
                      const isSelected = selectedPriceRanges.includes(range.value);
                      return (
                        <button
                          key={range.value}
                          onClick={() => togglePriceRange(range.value)}
                          className={`px-3 py-2 text-xs border text-left flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7] font-semibold'
                              : 'border-[#E8E2D5] text-[#22211F] hover:bg-[#F3EFE6]'
                          }`}
                        >
                          <span>{range.label}</span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Collection */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C]">
                    Collection
                  </h4>
                  <div className="space-y-2">
                    {COLLECTION_OPTIONS.map((col) => {
                      const isSelected = selectedCollections.includes(col.value);
                      return (
                        <button
                          key={col.value}
                          onClick={() => toggleCollection(col.value)}
                          className={`w-full px-3.5 py-2.5 text-xs border text-left flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7] font-semibold'
                              : 'border-[#E8E2D5] text-[#22211F] hover:bg-[#F3EFE6]'
                          }`}
                        >
                          <span>{col.label} Edit</span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 bg-[#F3EFE6] border-t border-[#E8E2D5] space-y-3">
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="w-full py-3.5 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
                >
                  View {filteredProducts.length} Results
                </button>
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="w-full text-center text-xs text-[#8E8474] hover:text-[#0E0D0C] uppercase tracking-wider underline"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
