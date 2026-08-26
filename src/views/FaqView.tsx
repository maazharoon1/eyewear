import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
  category: 'prescriptions' | 'shipping' | 'craft' | 'warranty';
}

const FAQS: FaqItem[] = [
  {
    category: 'prescriptions',
    q: 'How do I submit my optical prescription?',
    a: 'You can input your Sphere (SPH), Cylinder (CYL), Axis, and Pupillary Distance (PD) directly on any product page, or upload a scanned photo or PDF from your licensed optometrist. If you don’t have it handy at checkout, you can complete your purchase and reply to your confirmation email with the document attached.'
  },
  {
    category: 'prescriptions',
    q: 'What is Pupillary Distance (PD) and how do I measure it?',
    a: 'Pupillary Distance is the distance in millimeters between the centers of your pupils. It ensures the optical center of your prescription lens aligns precisely with your line of sight. Most optometrists include this on your prescription, or our concierge team can calculate it from a simple photo taken with a standard millimeter ruler held against your brow.'
  },
  {
    category: 'prescriptions',
    q: 'Do you fulfill progressive (multifocal) lenses and high-index prescriptions?',
    a: 'Yes. We craft ultra-thin 1.67 and 1.74 high-index lenses as well as premium Zeiss digital progressive lenses tailored for wide corridors of vision and seamless transitions between reading and distance.'
  },
  {
    category: 'shipping',
    q: 'How does the 30-Day At-Home Trial work?',
    a: 'We believe eyewear must be lived in. Enjoy 30 calendar days from the date of delivery to wear your frames in your daily routine. If the fit, optical weight, or style is not entirely flawless, return them for a 100% complimentary exchange or full refund. Return shipping is always free.'
  },
  {
    category: 'shipping',
    q: 'What are your delivery timeframes?',
    a: 'Non-prescription sunglasses and blue-light frames ship within 24-48 business hours via insured courier (3-5 business days). Custom optical prescription lenses require 5-7 business days of bespoke surfacing, edging, and laser calibration in our lab before expedited dispatch.'
  },
  {
    category: 'craft',
    q: 'Where are VÉRANO frames manufactured?',
    a: 'Our cellulose acetates are cured and hand-beveled in Cadore, Italy, by multi-generational artisans. Our ultra-lightweight beta-titanium components and wire cores are drawn and laser-welded in Fukui, Japan. Final optical lens edging and quality inspection take place in our bespoke optical studio.'
  },
  {
    category: 'craft',
    q: 'Are your acetate frames hypoallergenic?',
    a: 'Yes. Mazzucchelli 1849 cellulose acetate is an organic polymer derived from renewable plant fibers (cotton and wood pulp) and natural mineral pigments, free from toxic plasticizers and petroleum derivatives.'
  },
  {
    category: 'warranty',
    q: 'What is covered under the 2-Year Atelier Warranty?',
    a: 'Every VÉRANO frame is warranted against all manufacturing defects, solder joint failure, barrel hinge loosening, or acetate delamination for 2 full years from the date of purchase. We also offer lifetime complimentary ultrasonic cleanings and screw replacements.'
  }
];

export const FaqView: React.FC = () => {
  const { navigateTo } = useStore();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openIndices, setOpenIndices] = useState<number[]>([0, 3]);

  const toggleIndex = (i: number) => {
    setOpenIndices((prev) =>
      prev.includes(i) ? prev.filter((idx) => idx !== i) : [...prev, i]
    );
  };

  const filteredFaqs = activeCategory === 'all'
    ? FAQS
    : FAQS.filter((f) => f.category === activeCategory);

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">
            HELP & ATELIER POLICIES
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5449] font-sans leading-relaxed">
            Essential information regarding optical prescription submission, materials, 30-day home trial, and delivery.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-start sm:justify-center overflow-x-auto pb-4 gap-2 mb-10 border-b border-[#E8E2D5] scrollbar-none">
          {[
            { id: 'all', label: 'All Queries' },
            { id: 'prescriptions', label: 'Prescriptions & Optics' },
            { id: 'shipping', label: 'Shipping & 30-Day Trial' },
            { id: 'craft', label: 'Craft & Materials' },
            { id: 'warranty', label: 'Warranty & Care' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2.5 text-xs uppercase tracking-luxury font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#0E0D0C] text-[#FDFBF7]'
                  : 'bg-[#F3EFE6] text-[#5C5449] hover:bg-[#E8E2D5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="divide-y divide-[#E8E2D5] border-y border-[#E8E2D5] bg-[#FDFBF7]">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between text-left font-serif text-base sm:text-lg font-semibold text-[#0E0D0C] hover:text-[#9A7B50] transition-colors"
                >
                  <span className="pr-4">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#8E8474] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8E8474] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="pt-3 text-xs sm:text-sm text-[#5C5449] leading-relaxed font-sans pr-8">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-16 p-8 bg-[#F3EFE6] border border-[#E8E2D5] text-center space-y-4 rounded-xs">
          <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
            Require personal optical guidance?
          </h3>
          <p className="text-xs text-[#5C5449] max-w-md mx-auto">
            Our licensed opticians are available Monday through Friday for prescription evaluations and custom recommendations.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => navigateTo('contact')}
              className="px-6 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs uppercase tracking-luxury font-semibold hover:bg-[#2A2825] transition-colors"
            >
              Contact Concierge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
