import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FACE_SHAPES_DATA } from '../data/faceshapes';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';

export const FaceGuideView: React.FC = () => {
  const { openTryOn } = useStore();
  const [selectedShapeId, setSelectedShapeId] = useState<string>('oval');

  const currentShape =
    FACE_SHAPES_DATA.find((f) => f.id === selectedShapeId) || FACE_SHAPES_DATA[0];

  const matchedProducts = PRODUCTS.filter((p) =>
    currentShape.recommendedProductIds.includes(p.id)
  );

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
            OPTICAL GEOMETRY & PROPORTIONS
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            The Face Shape Guide
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5449] font-sans max-w-xl mx-auto leading-relaxed">
            Finding the ideal frame is an exercise in optical contrast. Select your facial structure below to see recommended silhouettes and proportion guidelines.
          </p>
        </div>

        {/* Face Shape Tabs */}
        <div className="flex justify-start sm:justify-center overflow-x-auto pb-4 gap-2 mb-12 border-b border-[#E8E2D5] scrollbar-none">
          {FACE_SHAPES_DATA.map((shape) => (
            <button
              key={shape.id}
              onClick={() => setSelectedShapeId(shape.id)}
              className={`px-5 py-3 text-xs uppercase tracking-luxury font-semibold whitespace-nowrap transition-all ${
                selectedShapeId === shape.id
                  ? 'bg-[#0E0D0C] text-[#FDFBF7]'
                  : 'bg-[#F3EFE6] text-[#5C5449] hover:bg-[#E8E2D5] hover:text-[#0E0D0C]'
              }`}
            >
              {shape.name}
            </button>
          ))}
        </div>

        {/* Active Face Shape Deep Dive */}
        <div className="bg-[#F3EFE6] border border-[#E8E2D5] p-6 sm:p-12 mb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-xs shadow-xs">
          {/* Left: Portrait Graphic (5 cols) */}
          <div className="lg:col-span-5 relative aspect-[4/5] bg-white overflow-hidden border border-[#E8E2D5]">
            <img
              src={currentShape.image}
              alt={currentShape.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[10px] uppercase tracking-luxury font-semibold px-3 py-1">
              {currentShape.name}
            </div>
          </div>

          {/* Right: Breakdown & Recommendations (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E0D0C]">
                {currentShape.name} Geometry
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5449] mt-2 leading-relaxed">
                {currentShape.description}
              </p>
            </div>

            {/* Key Characteristics */}
            <div className="space-y-2 pt-2">
              <span className="text-xs uppercase tracking-luxury font-semibold text-[#0E0D0C] block">
                Defining Proportions:
              </span>
              <ul className="space-y-1.5 text-xs text-[#5C5449]">
                {currentShape.characteristics.map((c, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended vs Avoid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#FDFBF7] border border-[#E8E2D5] space-y-2">
                <span className="text-[11px] uppercase tracking-ultra font-semibold text-[#3E7B44] flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Flattering Silhouettes</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentShape.recommendedShapes.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-[#F3EFE6] text-[11px] font-medium uppercase tracking-wider text-[#0E0D0C]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {currentShape.avoidShapes.length > 0 && (
                <div className="p-4 bg-[#FDFBF7] border border-[#E8E2D5] space-y-2">
                  <span className="text-[11px] uppercase tracking-ultra font-semibold text-[#B23B3B] flex items-center gap-1">
                    <X className="w-3.5 h-3.5" />
                    <span>Silhouettes To Avoid</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {currentShape.avoidShapes.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 bg-[#F3EFE6] text-[11px] font-medium uppercase tracking-wider text-[#8E8474]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Stylist Tip */}
            <div className="p-4 bg-[#0E0D0C] text-[#FDFBF7] rounded-xs space-y-1">
              <span className="text-[10px] uppercase tracking-ultra font-semibold text-[#C5A880] block">
                Atelier Stylist Tip
              </span>
              <p className="text-xs text-white/90 leading-relaxed">
                {currentShape.styleTip}
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Eyewear Grid for this Face Shape */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-4">
            <h3 className="font-serif text-2xl font-semibold text-[#0E0D0C]">
              Curated Frames For {currentShape.name}
            </h3>
            <button
              onClick={() => openTryOn(matchedProducts[0])}
              className="text-xs uppercase tracking-luxury text-[#0E0D0C] hover:text-[#C5A880] font-semibold flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Try On With {currentShape.name} Model</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {matchedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
