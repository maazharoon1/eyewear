import React from 'react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { ArrowLeft, Sparkles } from 'lucide-react';

export const CollectionDetailView: React.FC = () => {
  const { selectedCollectionId, navigateTo, openTryOn } = useStore();

  const collection =
    COLLECTIONS.find((c) => c.id === selectedCollectionId) || COLLECTIONS[0];

  const collectionProducts = PRODUCTS.filter(
    (p) => p.collection === collection.id
  );

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen">
      {/* Collection Hero Header */}
      <section className="relative min-h-[50vh] sm:min-h-[60vh] flex items-end bg-[#0E0D0C] text-[#FDFBF7] overflow-hidden border-b border-[#E8E2D5]">
        <img
          src={collection.heroImage}
          alt={collection.name}
          className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.75] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0E0D0C] via-[#0E0D0C]/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-4">
          <button
            onClick={() => navigateTo('collections')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C5A880] hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Collections</span>
          </button>

          <span className="block text-xs font-sans tracking-ultra uppercase text-[#C5A880] font-semibold">
            {collection.tagline}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight text-white">
            {collection.name}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-2xl leading-relaxed font-sans">
            {collection.story}
          </p>
        </div>
      </section>

      {/* Collection Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-4 mb-10">
          <span className="text-xs uppercase tracking-luxury text-[#8E8474] font-medium">
            {collectionProducts.length} Silhouettes In This Edit
          </span>

          <button
            onClick={() => openTryOn(collectionProducts[0])}
            className="flex items-center gap-1.5 text-xs uppercase tracking-luxury text-[#0E0D0C] hover:text-[#C5A880] font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Virtual Try-On Collection</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
