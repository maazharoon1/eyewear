import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { COLLECTIONS } from '../../data/collections';
import { JOURNAL_ARTICLES } from '../../data/journal';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, openProductDetail, openCollectionDetail, openJournalArticle, navigateTo } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Filter products
  const matchedProducts = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.frameShape.toLowerCase().includes(trimmed) ||
          p.frameColor.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed)
      ).slice(0, 6)
    : [];

  // Filter collections
  const matchedCollections = trimmed
    ? COLLECTIONS.filter(
        (c) =>
          c.name.toLowerCase().includes(trimmed) ||
          c.tagline.toLowerCase().includes(trimmed) ||
          c.description.toLowerCase().includes(trimmed)
      )
    : [];

  // Filter articles
  const matchedArticles = trimmed
    ? JOURNAL_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(trimmed) ||
          a.category.toLowerCase().includes(trimmed) ||
          a.excerpt.toLowerCase().includes(trimmed)
      ).slice(0, 3)
    : [];

  const handleSelectProduct = (id: string) => {
    setIsSearchOpen(false);
    openProductDetail(id);
  };

  const handleSelectCollection = (id: any) => {
    setIsSearchOpen(false);
    openCollectionDetail(id);
  };

  const handleSelectArticle = (slug: string) => {
    setIsSearchOpen(false);
    openJournalArticle(slug);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col bg-[#FDFBF7]/98 backdrop-blur-xl">
        {/* Top bar with close button */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between border-b border-[#E8E2D5]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-[#8E8474]">
            <Sparkles className="w-4 h-4 text-[#C5A880]" />
            <span>Search The Atelier</span>
          </div>

          <button
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-2 text-[#0E0D0C] hover:text-[#8E8474] transition-colors rounded-full hover:bg-[#F3EFE6]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Big Search Input Area */}
        <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 pt-10 pb-6 flex-1 overflow-y-auto">
          <div className="relative border-b-2 border-[#0E0D0C] pb-4">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search frames, sunglasses, optical, shapes, materials..."
              className="w-full bg-transparent text-xl sm:text-3xl font-serif text-[#0E0D0C] placeholder-[#A89F91] focus:outline-none pr-10"
            />
            {query ? (
              <button
                onClick={() => setQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-xs uppercase tracking-widest text-[#8E8474] hover:text-[#0E0D0C]"
              >
                Clear
              </button>
            ) : (
              <Search className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 text-[#A89F91]" />
            )}
          </div>

          {/* Quick Filter Tags (when empty) */}
          {!query && (
            <div className="mt-8 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-ultra text-[#8E8474] font-semibold mb-3">Trending Searches</p>
                <div className="flex flex-wrap gap-2">
                  {['Titanium Optical', 'Tortoise Sunglasses', 'Aviator', 'Cat-Eye', 'Blue Light', 'The Signature Edit', 'Mazzucchelli Acetate'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3.5 py-1.5 bg-[#F3EFE6] hover:bg-[#E8E2D5] text-[#22211F] text-xs tracking-wider rounded-full transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#E8E2D5]">
                <p className="text-[11px] uppercase tracking-ultra text-[#8E8474] font-semibold mb-3">Popular Categories</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigateTo('sunglasses');
                    }}
                    className="p-4 bg-[#F3EFE6] hover:bg-[#E8E2D5] text-left transition-colors group"
                  >
                    <span className="block font-serif text-sm font-semibold text-[#0E0D0C] group-hover:text-[#C5A880]">Sunglasses</span>
                    <span className="text-[11px] text-[#8E8474]">100% UV400 Protection</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigateTo('optical');
                    }}
                    className="p-4 bg-[#F3EFE6] hover:bg-[#E8E2D5] text-left transition-colors group"
                  >
                    <span className="block font-serif text-sm font-semibold text-[#0E0D0C] group-hover:text-[#C5A880]">Optical Frames</span>
                    <span className="text-[11px] text-[#8E8474]">Everyday Clarity</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigateTo('blue-light');
                    }}
                    className="p-4 bg-[#F3EFE6] hover:bg-[#E8E2D5] text-left transition-colors group"
                  >
                    <span className="block font-serif text-sm font-semibold text-[#0E0D0C] group-hover:text-[#C5A880]">Blue Light Shield</span>
                    <span className="text-[11px] text-[#8E8474]">Screen Comfort</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigateTo('frame-finder');
                    }}
                    className="p-4 bg-[#0E0D0C] text-[#FDFBF7] hover:bg-[#2A2825] text-left transition-colors"
                  >
                    <span className="block font-serif text-sm font-semibold text-[#C5A880]">Frame Finder Quiz</span>
                    <span className="text-[11px] text-white/60">Find your fit in 60s</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results Area */}
          {query && (
            <div className="mt-8 space-y-10">
              {/* Product Matches */}
              <div>
                <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-2 mb-4">
                  <h3 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C]">
                    Eyewear Results ({matchedProducts.length})
                  </h3>
                  {matchedProducts.length > 0 && (
                    <button
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigateTo('shop');
                      }}
                      className="text-xs text-[#C5A880] hover:underline flex items-center gap-1"
                    >
                      <span>View All in Catalog</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {matchedProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {matchedProducts.map((prod) => (
                      <div
                        key={prod.id}
                        onClick={() => handleSelectProduct(prod.id)}
                        className="p-3 bg-[#F3EFE6]/60 hover:bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer transition-colors flex items-center gap-4 group"
                      >
                        <div className="w-16 h-16 bg-white overflow-hidden shrink-0">
                          <img
                            src={prod.colors[0]?.images.front || prod.colors[0]?.images.angle}
                            alt={prod.name}
                            className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-wider text-[#8E8474]">{prod.category} • {prod.frameShape}</p>
                          <h4 className="font-serif text-sm font-semibold text-[#0E0D0C] group-hover:text-[#9A7B50] truncate">{prod.name}</h4>
                          <p className="text-xs font-semibold text-[#0E0D0C] mt-0.5">${prod.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#8E8474] italic py-2">No matching frames found for "{query}".</p>
                )}
              </div>

              {/* Collection Matches */}
              {matchedCollections.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C] border-b border-[#E8E2D5] pb-2 mb-4">
                    Collections ({matchedCollections.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchedCollections.map((col) => (
                      <div
                        key={col.id}
                        onClick={() => handleSelectCollection(col.id)}
                        className="p-4 bg-[#F3EFE6]/60 hover:bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer transition-colors group"
                      >
                        <h4 className="font-serif text-base font-semibold text-[#0E0D0C] group-hover:text-[#9A7B50]">
                          {col.name}
                        </h4>
                        <p className="text-xs text-[#8E8474] mt-1 line-clamp-2">{col.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Journal Articles Matches */}
              {matchedArticles.length > 0 && (
                <div>
                  <h3 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C] border-b border-[#E8E2D5] pb-2 mb-4">
                    Journal & Guides ({matchedArticles.length})
                  </h3>
                  <div className="space-y-3">
                    {matchedArticles.map((art) => (
                      <div
                        key={art.id}
                        onClick={() => handleSelectArticle(art.slug)}
                        className="p-4 bg-[#F3EFE6]/60 hover:bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#8E8474]">{art.category}</span>
                          <h4 className="font-serif text-sm font-semibold text-[#0E0D0C] group-hover:text-[#9A7B50]">{art.title}</h4>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8E8474] group-hover:translate-x-1 group-hover:text-[#0E0D0C] transition-all shrink-0 ml-4" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AnimatePresence>
  );
};
