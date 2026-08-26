import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Gem, Eye, Sparkles, ArrowRight } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen">
      {/* Editorial Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-[#0E0D0C] text-[#FDFBF7] overflow-hidden text-center">
        <img
          src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=1800&q=85"
          alt="Atelier craft"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4]"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-20 space-y-4">
          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#C5A880] font-semibold">
            THE HOUSE OF VÉRANO
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight">
            Architectural Eyewear. Master Craft.
          </h1>
          <p className="text-xs sm:text-base text-white/80 leading-relaxed max-w-xl mx-auto font-sans">
            Founded with a singular conviction: that eyewear should be an architectural extension of the wearer's individuality, sculpted from certified sustainable materials and built for a lifetime.
          </p>
        </div>
      </section>

      {/* Narrative Section 1 */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-ultra text-[#C5A880] font-semibold">THE ATELIER PHILOSOPHY</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#0E0D0C] leading-tight">
              Where Cadore Heritage Meets Japanese Precision.
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5449] leading-relaxed font-sans">
              Every VÉRANO frame undergoes more than 72 discrete fabrication processes across two heritage epicenters: the alpine valleys of Cadore, Italy, where master cellulose acetate colorists hand-finish our bevels, and Fukui, Japan, the global standard for aerospace-grade beta-titanium wire drawing.
            </p>
            <p className="text-xs sm:text-sm text-[#5C5449] leading-relaxed font-sans">
              We reject mass manufacturing shortcuts. We cure our custom 8mm acetate sheets for a minimum of 90 days to prevent warping, assemble with German OBE 5-barrel teflon hinges, and hand-bevel every temple edge for immediate weightless balance.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[4/5] bg-[#F3EFE6] border border-[#E8E2D5] overflow-hidden rounded-xs">
            <img
              src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85"
              alt="Hand finishing glasses"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Sustainable Material Standards */}
      <section className="py-20 bg-[#F3EFE6] border-y border-[#E8E2D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474]">PROVENANCE & INTEGRITY</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E0D0C]">
              Sustainable by Definition
            </h2>
            <p className="text-xs text-[#5C5449]">
              Crafted from renewable organic polymers and non-toxic mineral dyes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#FDFBF7] p-8 border border-[#E8E2D5] space-y-4">
              <Gem className="w-6 h-6 text-[#C5A880]" />
              <h3 className="font-serif text-lg font-semibold text-[#0E0D0C]">Mazzucchelli 1849 Cellulose</h3>
              <p className="text-xs text-[#5C5449] leading-relaxed">
                Derived exclusively from renewable cotton linters and FSC-certified wood pulp, ensuring rich depth, tactile warmth, and hypoallergenic skin contact.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-8 border border-[#E8E2D5] space-y-4">
              <ShieldCheck className="w-6 h-6 text-[#C5A880]" />
              <h3 className="font-serif text-lg font-semibold text-[#0E0D0C]">Japanese Beta-Titanium</h3>
              <p className="text-xs text-[#5C5449] leading-relaxed">
                Ultra-pure titanium alloy engineered in Sabae, Japan. Incredibly light, naturally memory-flexible, and completely corrosion-proof against perspiration.
              </p>
            </div>

            <div className="bg-[#FDFBF7] p-8 border border-[#E8E2D5] space-y-4">
              <Eye className="w-6 h-6 text-[#C5A880]" />
              <h3 className="font-serif text-lg font-semibold text-[#0E0D0C]">Carl Zeiss Optical CR-39</h3>
              <p className="text-xs text-[#5C5449] leading-relaxed">
                High-definition lenses with multilayer anti-reflective coatings, 100% UV400 shield, and oleophobic smudge resistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 text-center space-y-6">
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E0D0C]">
          Experience The VÉRANO Fit
        </h2>
        <p className="text-xs text-[#8E8474] max-w-md mx-auto">
          Explore our complete catalogue with 30-day complimentary at-home trials and free global shipping.
        </p>
        <div>
          <button
            onClick={() => navigateTo('shop')}
            className="px-8 py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors inline-flex items-center gap-2"
          >
            <span>Explore The Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
