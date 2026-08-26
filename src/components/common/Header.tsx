import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { Search, Heart, ShoppingBag, Menu, X, Sparkles, User, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const {
    activeView,
    navigateTo,
    cartCount,
    wishlistCount,
    setIsCartOpen,
    setIsSearchOpen,
    openTryOn
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollectionsHovered, setIsCollectionsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#0E0D0C] text-[#FDFBF7] text-[11px] font-sans tracking-luxury uppercase py-2 px-4 text-center select-none border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-4">
          <span>COMPLIMENTARY SHIPPING ON ORDERS OVER $150</span>
          <span className="hidden md:inline text-white/30">•</span>
          <span className="hidden md:inline">30-DAY AT-HOME TRIAL</span>
          <span className="hidden lg:inline text-white/30">•</span>
          <span className="hidden lg:inline">HANDCRAFTED ITALIAN ACETATE</span>
        </div>
      </div>

      {/* Main Header Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-xs border-b border-[#E8E2D5]'
            : 'bg-[#FDFBF7] border-b border-[#E8E2D5]/60'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Mobile menu button + Desktop Navigation Links */}
                <div className="flex-1 flex justify-center text-center px-4">
              <button
                id="brand-logo-btn"
                onClick={() => navigateTo('home')}
                className="group flex flex-col items-center justify-center focus:outline-none"
              >
                <span className="font-serif text-2xl sm:text-3xl tracking-[0.22em] text-[#0E0D0C] uppercase font-medium group-hover:opacity-80 transition-opacity">
                  VÉRANO
                </span>
                <span className="text-[9px] font-sans tracking-ultra text-[#8E8474] uppercase -mt-0.5">
                  EYEWEAR
                </span>
              </button>
            </div>
            <div className="flex items-center gap-8">
              <button
                id="mobile-menu-toggle-btn"
                type="button"
                aria-label="Open mobile menu"
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 text-[#121212] hover:text-[#8E8474] transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Desktop Navigation Links */}
              <nav className="hidden lg:flex items-center space-x-7">
                <button
                  id="nav-shop-all"
                  onClick={() => navigateTo('shop', { categoryFilter: 'all' })}
                  className={`text-[12px] uppercase tracking-luxury font-medium transition-colors py-2 relative ${
                    activeView === 'shop' ? 'text-[#0E0D0C] font-semibold' : 'text-[#5C5449] hover:text-[#0E0D0C]'
                  }`}
                >
                  Eyewear
                  {activeView === 'shop' && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#0E0D0C]" />
                  )}
                </button>

              

            

                {/* Collections Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsCollectionsHovered(true)}
                  onMouseLeave={() => setIsCollectionsHovered(false)}
                >
                  <button
                    id="nav-collections-dropdown"
                    onClick={() => navigateTo('collections')}
                    className={`text-[12px] uppercase tracking-luxury font-medium transition-colors py-2 flex items-center gap-1 relative ${
                      activeView === 'collections' || activeView === 'collection-detail'
                        ? 'text-[#0E0D0C] font-semibold'
                        : 'text-[#5C5449] hover:text-[#0E0D0C]'
                    }`}
                  >
                    Collections
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isCollectionsHovered ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isCollectionsHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 w-64 bg-[#FDFBF7] shadow-xl border border-[#E8E2D5] py-3 px-2 z-50 rounded-xs"
                      >
                        <button
                          onClick={() => navigateTo('collection-detail', { collectionId: 'signature' })}
                          className="w-full text-left px-3 py-2 text-[12px] uppercase tracking-widest text-[#22211F] hover:bg-[#F3EFE6] transition-colors rounded-xs flex flex-col"
                        >
                          <span className="font-semibold">The Signature Edit</span>
                          <span className="text-[10px] text-[#8E8474] normal-case tracking-normal">Iconic silhouettes</span>
                        </button>
                        <button
                          onClick={() => navigateTo('collection-detail', { collectionId: 'essential' })}
                          className="w-full text-left px-3 py-2 text-[12px] uppercase tracking-widest text-[#22211F] hover:bg-[#F3EFE6] transition-colors rounded-xs flex flex-col"
                        >
                          <span className="font-semibold">The Essentials</span>
                          <span className="text-[10px] text-[#8E8474] normal-case tracking-normal">Daily comfort frames</span>
                        </button>
                        <button
                          onClick={() => navigateTo('collection-detail', { collectionId: 'nocturne' })}
                          className="w-full text-left px-3 py-2 text-[12px] uppercase tracking-widest text-[#22211F] hover:bg-[#F3EFE6] transition-colors rounded-xs flex flex-col"
                        >
                          <span className="font-semibold">Nocturne</span>
                          <span className="text-[10px] text-[#8E8474] normal-case tracking-normal">Bold dark sunglasses</span>
                        </button>
                        <button
                          onClick={() => navigateTo('collection-detail', { collectionId: 'lumiere' })}
                          className="w-full text-left px-3 py-2 text-[12px] uppercase tracking-widest text-[#22211F] hover:bg-[#F3EFE6] transition-colors rounded-xs flex flex-col"
                        >
                          <span className="font-semibold">Lumière</span>
                          <span className="text-[10px] text-[#8E8474] normal-case tracking-normal">Titanium & crystal wire</span>
                        </button>
                        <button
                          onClick={() => navigateTo('collection-detail', { collectionId: 'archive' })}
                          className="w-full text-left px-3 py-2 text-[12px] uppercase tracking-widest text-[#22211F] hover:bg-[#F3EFE6] transition-colors rounded-xs flex flex-col"
                        >
                          <span className="font-semibold">Archive</span>
                          <span className="text-[10px] text-[#8E8474] normal-case tracking-normal">Numbered limited editions</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  id="nav-new-arrivals"
                  onClick={() => navigateTo('shop', { categoryFilter: 'new-arrivals' })}
                  className="text-[12px] uppercase tracking-luxury font-medium text-[#5C5449] hover:text-[#0E0D0C] transition-colors py-2"
                >
                  New Arrivals
                </button>

             
              </nav>
            </div>

            {/* Center: Brand Logo */}
        

            {/* Right: Actions (Search, Try-On, Wishlist, Cart, Shop CTA) */}
            <div className="flex items-center justify-end space-x-4 sm:space-x-6">
              {/* Virtual Try-On Pill button */}
              <button
                id="header-tryon-btn"
                onClick={() => openTryOn()}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 ml-10 rounded-full border border-[#D9D2C7] bg-[#F3EFE6] hover:bg-[#E8E2D5] text-[#22211F] text-[11px] font-medium tracking-wider uppercase transition-all shadow-2xs cursor-pointer"
                title="Virtual Try-On Experience"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#9A7B50]" />
                <span>Try It On</span>
              </button>

              {/* Search Button */}
              <button
                id="header-search-btn"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search store"
                className="p-2 text-[#22211F] hover:text-[#9A7B50] transition-colors focus:outline-none"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Button */}
              <button
                id="header-wishlist-btn"
                onClick={() => navigateTo('wishlist')}
                aria-label="View wishlist"
                className="p-2 text-[#22211F] hover:text-[#9A7B50] transition-colors relative focus:outline-none"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#0E0D0C] text-[#FDFBF7] text-[10px] font-medium rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                id="header-cart-btn"
                onClick={() => setIsCartOpen(true)}
                aria-label="View shopping cart"
                className="p-2 text-[#22211F] hover:text-[#9A7B50] transition-colors relative focus:outline-none"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#C5A880] text-[#0E0D0C] text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Primary CTA (Desktop) */}
              <button
                id="header-shop-cta"
                onClick={() => navigateTo('shop', { categoryFilter: 'all' })}
                className="hidden xl:inline-flex items-center justify-center px-4 py-2 bg-[#0E0D0C] text-[#FDFBF7] text-[11px] font-sans tracking-luxury uppercase font-medium hover:bg-[#2A2825] transition-colors shadow-xs"
              >
                Shop Eyewear
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-full max-w-sm bg-[#FDFBF7] z-50 shadow-2xl flex flex-col justify-between overflow-y-auto lg:hidden"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#E8E2D5] flex items-center justify-between">
                <div>
                  <span className="font-serif text-xl tracking-[0.2em] text-[#0E0D0C] uppercase font-medium">
                    VÉRANO
                  </span>
                  <span className="block text-[8px] font-sans tracking-ultra text-[#8E8474] uppercase">
                    EYEWEAR
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-[#22211F] hover:text-[#8E8474]"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <p className="text-[10px] uppercase tracking-ultra text-[#8E8474] font-semibold">Store Catalog</p>
                  
                  <button
                    onClick={() => {
                      navigateTo('shop', { categoryFilter: 'all' });
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-lg font-serif text-[#0E0D0C] hover:text-[#9A7B50]"
                  >
                    All Eyewear
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('sunglasses');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-lg font-serif text-[#0E0D0C] hover:text-[#9A7B50]"
                  >
                    Sunglasses
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('optical');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-lg font-serif text-[#0E0D0C] hover:text-[#9A7B50]"
                  >
                    Optical Frames
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('blue-light');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-lg font-serif text-[#0E0D0C] hover:text-[#9A7B50]"
                  >
                    Blue Light Glasses
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('collections');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-lg font-serif text-[#0E0D0C] hover:text-[#9A7B50]"
                  >
                    Collections
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E8E2D5] space-y-3">
                  <p className="text-[10px] uppercase tracking-ultra text-[#8E8474] font-semibold">Discover & Tools</p>

                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openTryOn();
                    }}
                    className="flex items-center gap-2 w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50] font-medium"
                  >
                    <Sparkles className="w-4 h-4 text-[#9A7B50]" />
                    <span>Virtual Try-On Experience</span>
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('frame-finder');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50]"
                  >
                    Interactive Frame Finder Quiz
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('face-guide');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50]"
                  >
                    Face Shape Guide
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('size-guide');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50]"
                  >
                    Frame Sizing Guide
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('journal');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50]"
                  >
                    The Journal
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('about');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50]"
                  >
                    About VÉRANO
                  </button>

                  <button
                    onClick={() => {
                      navigateTo('contact');
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left text-[14px] text-[#22211F] hover:text-[#9A7B50]"
                  >
                    Concierge & Contact
                  </button>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="p-6 bg-[#F3EFE6] border-t border-[#E8E2D5]">
                <button
                  onClick={() => {
                    navigateTo('shop', { categoryFilter: 'all' });
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-medium hover:bg-[#2A2825] transition-colors"
                >
                  Shop The Full Collection
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
