import React from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Ruler, CreditCard, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useStore();

  if (!isSizeGuideOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSizeGuideOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl bg-[#FDFBF7] shadow-2xl border border-[#E8E2D5] z-10 overflow-hidden rounded-xs max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E8E2D5] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Ruler className="w-5 h-5 text-[#C5A880]" />
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                  Eyewear Sizing & Dimensions Guide
                </h3>
                <p className="text-[11px] text-[#8E8474] uppercase tracking-wider">
                  Precise millimeter measurements for optimal comfort
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsSizeGuideOpen(false)}
              className="p-2 text-[#0E0D0C] hover:text-[#8E8474] rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
            {/* Visual Frame Anatomy Graphic */}
            <div className="bg-[#F3EFE6] p-6 border border-[#E8E2D5] rounded-xs text-center space-y-4">
              <div className="relative max-w-md mx-auto py-4">
                {/* Stylized vector representation of glasses */}
                <div className="flex items-center justify-center gap-4">
                  {/* Left Lens */}
                  <div className="relative w-36 h-24 border-2 border-[#0E0D0C] rounded-md bg-white/60 flex items-center justify-center">
                    <span className="text-[11px] font-mono text-[#8E8474]">Lens Width (52mm)</span>
                    <div className="absolute -bottom-3 inset-x-2 border-b border-dashed border-[#0E0D0C]/40" />
                  </div>

                  {/* Bridge */}
                  <div className="relative w-10 h-2 bg-[#0E0D0C] flex flex-col items-center">
                    <span className="text-[10px] font-mono text-[#8E8474] absolute -top-5 whitespace-nowrap">
                      Bridge (19mm)
                    </span>
                  </div>

                  {/* Right Lens */}
                  <div className="relative w-36 h-24 border-2 border-[#0E0D0C] rounded-md bg-white/60 flex items-center justify-center">
                    <span className="text-[11px] font-mono text-[#8E8474]">Lens Width (52mm)</span>
                    <div className="absolute -bottom-3 inset-x-2 border-b border-dashed border-[#0E0D0C]/40" />
                  </div>
                </div>

                {/* Temple indicator */}
                <div className="mt-6 text-xs text-[#5C5449] font-mono">
                  Temple Arm Length: 145mm
                </div>
              </div>

              <p className="text-xs text-[#5C5449] italic">
                Example inscription inside temple arm: <strong className="font-mono text-[#0E0D0C]">52 □ 19 - 145</strong>
              </p>
            </div>

            {/* Sizing Breakdown Table */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-ultra font-semibold text-[#0E0D0C]">
                Frame Width Classifications
              </h4>

              <div className="border border-[#E8E2D5] divide-y divide-[#E8E2D5] text-xs">
                <div className="grid grid-cols-3 p-3 bg-[#F3EFE6] font-semibold text-[#0E0D0C]">
                  <span>Size Category</span>
                  <span>Total Frame Width</span>
                  <span>Best For</span>
                </div>
                <div className="grid grid-cols-3 p-3 text-[#5C5449]">
                  <span className="font-medium text-[#0E0D0C]">Small / Narrow</span>
                  <span>125 mm – 133 mm</span>
                  <span>Petite faces, delicate bone structures</span>
                </div>
                <div className="grid grid-cols-3 p-3 text-[#5C5449] bg-white">
                  <span className="font-medium text-[#0E0D0C]">Medium / Standard</span>
                  <span>134 mm – 141 mm</span>
                  <span>Most adult face proportions (universal)</span>
                </div>
                <div className="grid grid-cols-3 p-3 text-[#5C5449]">
                  <span className="font-medium text-[#0E0D0C]">Large / Wide</span>
                  <span>142 mm – 150 mm</span>
                  <span>Broader temples, statements, relaxed fit</span>
                </div>
              </div>
            </div>

            {/* Credit Card Sizing Test Method */}
            <div className="bg-white p-5 border border-[#E8E2D5] rounded-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E0D0C] uppercase tracking-wider">
                <CreditCard className="w-4 h-4 text-[#C5A880]" />
                <span>The At-Home Credit Card Measurement Test</span>
              </div>
              <p className="text-xs text-[#5C5449] leading-relaxed">
                Standard credit cards share the approximate optical proportion of a standard eyewear lens width:
              </p>
              <ol className="text-xs text-[#5C5449] space-y-2 list-decimal list-inside leading-relaxed">
                <li>Stand in front of a mirror with a standard card held vertically against your nose bridge.</li>
                <li><strong>Extends past the edge of your eye:</strong> Choose <strong>Small / Narrow</strong> frames.</li>
                <li><strong>Touches the outer corner of your eye:</strong> Choose <strong>Medium / Standard</strong> frames.</li>
                <li><strong>Ends before the outer edge of your eye:</strong> Choose <strong>Large / Wide</strong> frames.</li>
              </ol>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 bg-[#F3EFE6] border-t border-[#E8E2D5] flex justify-end">
            <button
              onClick={() => setIsSizeGuideOpen(false)}
              className="px-6 py-2.5 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
            >
              Close Guide
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
