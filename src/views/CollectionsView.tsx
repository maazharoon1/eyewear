import React from 'react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/collections';
import { ArrowRight, Sparkles } from 'lucide-react';

export const CollectionsView: React.FC = () => {
  const { openCollectionDetail } = useStore();

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
            ATELIER EDITIONS
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Curated Collections
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5449] font-sans max-w-xl mx-auto leading-relaxed">
            Each VÉRANO collection represents a distinct architectural study—from hand-chiseled acetates to featherlight Japanese titanium.
          </p>
        </div>

        {/* Collections Stack */}
        <div className="space-y-16 lg:space-y-24">
          {COLLECTIONS.map((col, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={col.id}
                onClick={() => openCollectionDetail(col.id)}
                className="group cursor-pointer bg-[#F3EFE6] border border-[#E8E2D5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 items-center shadow-xs hover:shadow-xl transition-all duration-500"
              >
                {/* Image (7 cols) */}
                <div
                  className={`lg:col-span-7 h-80 sm:h-96 lg:h-[460px] overflow-hidden ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <img
                    src={col.heroImage}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Text Content (5 cols) */}
                <div
                  className={`lg:col-span-5 p-8 sm:p-12 lg:p-14 space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-sans tracking-ultra uppercase text-[#C5A880] font-semibold block">
                      {col.tagline}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E0D0C] group-hover:text-[#9A7B50] transition-colors">
                      {col.name}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5C5449] leading-relaxed font-sans">
                    {col.description}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 text-xs font-sans tracking-luxury uppercase font-semibold text-[#0E0D0C] group-hover:text-[#C5A880] transition-colors">
                      <span>Explore {col.name}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
