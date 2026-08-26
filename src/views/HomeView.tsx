import React from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { COLLECTIONS } from '../data/collections';
import { JOURNAL_ARTICLES } from '../data/journal';
import { REVIEWS, PRESS_QUOTES } from '../data/reviews';
import { ProductCard } from '../components/product/ProductCard';
import { ArrowRight, Sparkles, ShieldCheck, Gem, Eye, Compass, Star, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const HomeView: React.FC = () => {
  const { navigateTo, openProductDetail, openCollectionDetail, openJournalArticle, openTryOn } = useStore();

  const signatureProducts = PRODUCTS.filter((p) => p.isBestSeller || p.collection === 'signature').slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center bg-[#F3EFE6] border-b border-[#E8E2D5] overflow-hidden">
        {/* Background Editorial Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=2000&q=85"
            alt="VÉRANO Eyewear Editorial Campaign"
            className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#0E0D0C]/80 via-[#0E0D0C]/40 to-transparent md:w-3/5" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0E0D0C]/70 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl text-[#FDFBF7] space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-xs font-sans tracking-ultra uppercase text-[#C5A880]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Autumn / Winter Collection</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.08] text-white"
            >
              See Yourself Differently.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-sm sm:text-base text-white/80 font-sans leading-relaxed max-w-lg"
            >
              Architectural proportions, certified Italian cellulose acetate, and featherlight Japanese titanium. Eyewear designed to be lived in.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <button
                id="hero-shop-collection-btn"
                onClick={() => navigateTo('shop', { categoryFilter: 'all' })}
                className="px-8 py-4 bg-[#FDFBF7] text-[#0E0D0C] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#C5A880] hover:text-[#0E0D0C] transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Discover Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-tryon-btn"
                onClick={() => openTryOn()}
                className="px-6 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs font-sans tracking-luxury uppercase font-semibold transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
                <span>Virtual Try-On</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Atelier Spec Strip */}
        <div className="absolute bottom-6 right-6 z-10 hidden lg:flex items-center gap-6 px-5 py-3 bg-black/60 backdrop-blur-md border border-white/10 text-[#FDFBF7] text-[11px] font-mono uppercase tracking-wider">
          <span>Model: NOIR 02</span>
          <span className="text-white/30">•</span>
          <span>Mazzucchelli 1849 Acetate</span>
          <span className="text-white/30">•</span>
          <span>Carl Zeiss CR-39 Lenses</span>
        </div>
      </section>

      {/* 2. CATEGORY BENTO SECTION */}
      <section className="py-20 border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">CURATED DISCIPLINES</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E0D0C] mt-1">Explore By Purpose</h2>
            </div>
            <button
              onClick={() => navigateTo('shop', { categoryFilter: 'all' })}
              className="mt-4 md:mt-0 text-xs font-sans tracking-luxury uppercase text-[#0E0D0C] hover:text-[#C5A880] flex items-center gap-1.5 font-semibold group"
            >
              <span>View All 24 Silhouettes</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1. Optical */}
            <div
              onClick={() => navigateTo('optical')}
              className="group relative h-96 overflow-hidden bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80"
                alt="Optical Eyewear"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0E0D0C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FDFBF7]">
                <span className="text-[10px] tracking-ultra uppercase text-[#C5A880] font-semibold">Everyday Clarity</span>
                <h3 className="font-serif text-2xl font-semibold mt-0.5">Optical Frames</h3>
                <p className="text-xs text-white/70 mt-1">Balanced proportions for prescription and daily wear.</p>
                <div className="mt-3 flex items-center gap-1 text-[11px] uppercase tracking-wider text-white font-medium group-hover:text-[#C5A880] transition-colors">
                  <span>Shop Optical</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* 2. Sunglasses */}
            <div
              onClick={() => navigateTo('sunglasses')}
              className="group relative h-96 overflow-hidden bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80"
                alt="Sun Eyewear"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0E0D0C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FDFBF7]">
                <span className="text-[10px] tracking-ultra uppercase text-[#C5A880] font-semibold">UV400 Protection</span>
                <h3 className="font-serif text-2xl font-semibold mt-0.5">Sunglasses</h3>
                <p className="text-xs text-white/70 mt-1">Statement silhouettes fitted with polarized sun lenses.</p>
                <div className="mt-3 flex items-center gap-1 text-[11px] uppercase tracking-wider text-white font-medium group-hover:text-[#C5A880] transition-colors">
                  <span>Shop Sun</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* 3. Blue Light */}
            <div
              onClick={() => navigateTo('blue-light')}
              className="group relative h-96 overflow-hidden bg-[#F3EFE6] border border-[#E8E2D5] cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=800&q=80"
                alt="Blue Light Glasses"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0E0D0C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FDFBF7]">
                <span className="text-[10px] tracking-ultra uppercase text-[#C5A880] font-semibold">Screen Comfort</span>
                <h3 className="font-serif text-2xl font-semibold mt-0.5">Blue Light Shield</h3>
                <p className="text-xs text-white/70 mt-1">Crystal clarity filtering digital glare and eye fatigue.</p>
                <div className="mt-3 flex items-center gap-1 text-[11px] uppercase tracking-wider text-white font-medium group-hover:text-[#C5A880] transition-colors">
                  <span>Shop Blue Light</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE SIGNATURE EDIT (Featured Products) */}
      <section className="py-24 border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">FLAGSHIP SILHOUETTES</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0E0D0C]">The Signature Edit</h2>
            <p className="text-xs sm:text-sm text-[#5C5449] font-sans pt-1">
              Hand-polished Italian acetates, balanced facial ergonomics, and custom hardware that define the house of VÉRANO.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              onClick={() => navigateTo('shop', { categoryFilter: 'all' })}
              className="px-8 py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <span>Explore All Signatures</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. ATELIER CRAFTSMANSHIP & PHILOSOPHY */}
      <section className="py-24 bg-[#0E0D0C] text-[#FDFBF7] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Editorial Image Stack (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] bg-white/5 border border-white/10 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=900&q=85"
                  alt="Eyewear artisan hand polishing acetate"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#C5A880] text-[#0E0D0C] p-6 hidden sm:block max-w-xs shadow-xl">
                <p className="font-serif text-lg font-medium leading-snug">
                  "Over 72 individual steps from raw acetate block to finished frame."
                </p>
                <span className="block text-[10px] uppercase tracking-ultra mt-2 font-semibold">
                  Cadore, Italy & Sabae, Japan
                </span>
              </div>
            </div>

            {/* Right: Craft Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-8 lg:pl-8">
              <div>
                <p className="text-[11px] font-sans tracking-ultra uppercase text-[#C5A880]">THE ARTISAN STANDARD</p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight mt-2 text-white">
                  Crafted Without Compromise.
                </h2>
              </div>

              <p className="text-sm text-[#8E8474] leading-relaxed font-sans max-w-xl">
                True luxury is felt the moment you put a frame on your face. We partner exclusively with multi-generational family workshops in Northern Italy and Fukui, Japan, combining heritage bench craft with aerospace-grade precision.
              </p>

              {/* 3 Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-white/10">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#C5A880]">
                    <Gem className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">Italian Acetate</h4>
                  <p className="text-xs text-[#8E8474]">Made from renewable cotton & wood pulp for organic warmth and rich depth.</p>
                </div>

                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#C5A880]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">Beta-Titanium</h4>
                  <p className="text-xs text-[#8E8474]">Hypoallergenic Japanese wire cores and custom 5-barrel German hinges.</p>
                </div>

                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#C5A880]">
                    <Eye className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">Zeiss Optics</h4>
                  <p className="text-xs text-[#8E8474]">Museum-grade anti-reflective coatings and zero aberration optical clarity.</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('about')}
                  className="px-6 py-3 border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-[#0E0D0C] text-xs font-sans tracking-luxury uppercase font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Discover Our Story & Workshop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE FRAME FINDER CALLOUT BANNER */}
      <section className="py-20 bg-[#F3EFE6] border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-[#0E0D0C] text-[#FDFBF7] p-8 sm:p-14 overflow-hidden rounded-xs border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl space-y-4 z-10">
              <div className="inline-flex items-center gap-2 text-[#C5A880] text-xs uppercase tracking-ultra font-semibold">
                <Compass className="w-4 h-4" />
                <span>Facial Geometry Matching</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight">
                Not sure which frame shape fits your face?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E8474] leading-relaxed">
                Take our 60-second interactive Frame Finder Quiz. We match your jawline, cheekbones, and lifestyle to curated silhouettes.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  id="home-framefinder-btn"
                  onClick={() => navigateTo('frame-finder')}
                  className="px-6 py-3.5 bg-[#C5A880] text-[#0E0D0C] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#E8DCB8] transition-colors flex items-center gap-2"
                >
                  <span>Start Frame Finder Quiz</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigateTo('face-guide')}
                  className="px-6 py-3.5 border border-white/20 text-white text-xs font-sans tracking-luxury uppercase font-medium hover:bg-white/10 transition-colors"
                >
                  View Face Shape Guide
                </button>
              </div>
            </div>

            {/* Right graphic */}
            <div className="relative z-10 hidden md:block">
              <div className="w-48 h-48 rounded-full border border-[#C5A880]/30 flex items-center justify-center p-4 bg-white/5 backdrop-blur-xs text-center">
                <div>
                  <span className="font-serif text-3xl text-[#C5A880] font-semibold block">98.4%</span>
                  <span className="text-[10px] text-white/70 uppercase tracking-wider block mt-1">
                    First-Try Perfect Fit Rate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEW ARRIVALS CAROUSEL/GRID */}
      <section className="py-24 border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">FRESH ATELIER RELEASES</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E0D0C] mt-1">New Arrivals</h2>
            </div>
            <button
              onClick={() => navigateTo('shop', { categoryFilter: 'new-arrivals' })}
              className="mt-4 md:mt-0 text-xs font-sans tracking-luxury uppercase text-[#0E0D0C] hover:text-[#C5A880] flex items-center gap-1.5 font-semibold group"
            >
              <span>Explore All New Releases</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRESS & TESTIMONIALS SECTION */}
      <section className="py-24 bg-[#F3EFE6] border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Press Quotes */}
          <div className="border-b border-[#E8E2D5] pb-16">
            <p className="text-center text-[11px] font-sans tracking-ultra uppercase text-[#8E8474] mb-10">
              EDITORIAL PRAISE
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRESS_QUOTES.map((pq, idx) => (
                <div key={idx} className="bg-[#FDFBF7] p-8 border border-[#E8E2D5] flex flex-col justify-between space-y-6">
                  <p className="font-serif text-base italic text-[#22211F] leading-relaxed">
                    "{pq.quote}"
                  </p>
                  <div>
                    <span className="block text-xs uppercase tracking-luxury font-bold text-[#0E0D0C]">{pq.source}</span>
                    <span className="text-[10px] text-[#8E8474]">{pq.author}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Customer Reviews */}
          <div className="pt-16">
            <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
              <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">VERIFIED COLLECTORS</p>
              <h2 className="font-serif text-3xl font-medium text-[#0E0D0C]">Worn & Revered</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEWS.slice(0, 3).map((rev) => (
                <div key={rev.id} className="bg-[#FDFBF7] p-6 border border-[#E8E2D5] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex text-[#C5A880]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-[#3E7B44] font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Buyer</span>
                    </div>
                  </div>

                  <h4 className="font-serif text-sm font-semibold text-[#0E0D0C]">{rev.title}</h4>
                  <p className="text-xs text-[#5C5449] leading-relaxed line-clamp-4">"{rev.comment}"</p>

                  <div className="pt-2 border-t border-[#E8E2D5] flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[#0E0D0C]">{rev.author}</span>
                    <span className="text-[#8E8474]">{rev.framePurchased}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. JOURNAL & EDITORIAL STORIES */}
      <section className="py-24 border-b border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">THE OPTICAL DISPATCH</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E0D0C] mt-1">The Journal</h2>
            </div>
            <button
              onClick={() => navigateTo('journal')}
              className="mt-4 md:mt-0 text-xs font-sans tracking-luxury uppercase text-[#0E0D0C] hover:text-[#C5A880] flex items-center gap-1.5 font-semibold group"
            >
              <span>Read All Articles</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.slice(0, 3).map((art) => (
              <div
                key={art.id}
                onClick={() => openJournalArticle(art.slug)}
                className="group cursor-pointer flex flex-col space-y-4"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F3EFE6] border border-[#E8E2D5]">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-ultra text-[#8E8474]">
                    <span>{art.category}</span>
                    <span>•</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0E0D0C] group-hover:text-[#C5A880] transition-colors leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#5C5449] line-clamp-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
