import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Heart, Share2, Sparkles, ShoppingBag, Check } from 'lucide-react';

export const WishlistView: React.FC = () => {
  const { wishlist, navigateTo, showToast } = useStore();
  const [copied, setCopied] = useState(false);

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    showToast('Wishlist link copied to clipboard.');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#E8E2D5] pb-8 mb-12 gap-4">
          <div>
            <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
              PERSONAL ATELIER CURATION
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight mt-1">
              Your Saved Wishlist
            </h1>
            <p className="text-xs text-[#5C5449] mt-1">
              {wishlistProducts.length} {wishlistProducts.length === 1 ? 'silhouette' : 'silhouettes'} saved for later consideration.
            </p>
          </div>

          {wishlistProducts.length > 0 && (
            <button
              onClick={handleShare}
              className="px-4 py-2.5 border border-[#E8E2D5] bg-[#F3EFE6] hover:bg-[#E8E2D5] text-[#0E0D0C] text-xs font-sans tracking-luxury uppercase font-semibold transition-colors flex items-center gap-2 self-start sm:self-auto"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#3E7B44]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Share Wishlist'}</span>
            </button>
          )}
        </div>

        {/* Saved Items */}
        {wishlistProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F3EFE6] flex items-center justify-center mx-auto text-[#8E8474]">
              <Heart className="w-8 h-8 stroke-1" />
            </div>
            <h2 className="font-serif text-2xl text-[#0E0D0C]">Your wishlist is empty</h2>
            <p className="text-xs text-[#8E8474] leading-relaxed">
              Explore our contemporary optical frames, polarized sunglasses, and limited edition silhouettes to save your favorites.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="px-8 py-3.5 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors inline-block"
            >
              Discover Collection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
