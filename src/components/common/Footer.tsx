import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck, RefreshCw, Sparkles, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useStore();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#0E0D0C] text-[#FDFBF7] pt-20 pb-12 border-t border-white/10">
      {/* Brand Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[#C5A880]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">Complimentary Shipping</h4>
              <p className="text-xs text-[#8E8474] mt-1">Free express delivery on all orders above $150 USD worldwide.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[#C5A880]">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">30-Day At-Home Trial</h4>
              <p className="text-xs text-[#8E8474] mt-1">Experience the fit and weight in natural light. Free returns.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[#C5A880]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">Two-Year Warranty</h4>
              <p className="text-xs text-[#8E8474] mt-1">Crafted with hand-finished Italian acetate and Japanese titanium.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 text-[#C5A880]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7]">Carl Zeiss Optics</h4>
              <p className="text-xs text-[#8E8474] mt-1">100% UV400 and high-definition anti-reflective treatments.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand & Newsletter Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6 pr-0 lg:pr-8">
            <div>
              <span className="font-serif text-3xl tracking-[0.22em] uppercase font-medium text-[#FDFBF7]">
                VÉRANO
              </span>
              <span className="block text-[9px] font-sans tracking-ultra text-[#C5A880] uppercase mt-1">
                SEE YOURSELF DIFFERENTLY.
              </span>
            </div>

            <p className="text-xs text-[#8E8474] leading-relaxed max-w-md font-sans">
              Contemporary eyewear designed around individuality, comfort, and effortless style. Handcrafted in limited editions using certified sustainable Italian cellulose acetate and Japanese beta-titanium.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <h4 className="text-xs uppercase tracking-luxury font-semibold text-[#FDFBF7] mb-2">
                SEE WHAT'S NEXT.
              </h4>
              <p className="text-xs text-[#8E8474] mb-3">
                Receive private invitations to limited silhouette drops, design previews, and optical editorials.
              </p>

              {isSubscribed ? (
                <div className="flex items-center space-x-2 text-xs text-[#C5A880] bg-white/5 p-3 rounded-xs border border-[#C5A880]/30">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Welcome to the VÉRANO circle. Your preview invitation is on the way.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-md">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 bg-white/5 border border-white/15 px-4 py-3 text-xs text-[#FDFBF7] placeholder-[#8E8474] focus:outline-none focus:border-[#C5A880] transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="bg-[#C5A880] text-[#0E0D0C] px-5 py-3 text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#E8DCB8] transition-colors shrink-0 flex items-center gap-1"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* SHOP */}
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-ultra font-semibold text-[#FDFBF7]">SHOP</p>
              <ul className="space-y-2.5 text-xs text-[#8E8474]">
                <li>
                  <button
                    onClick={() => navigateTo('optical')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Optical
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('sunglasses')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Sunglasses
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('blue-light')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Blue Light
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('shop', { categoryFilter: 'new-arrivals' })}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    New Arrivals
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('shop', { categoryFilter: 'best-sellers' })}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Best Sellers
                  </button>
                </li>
              </ul>
            </div>

            {/* DISCOVER */}
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-ultra font-semibold text-[#FDFBF7]">DISCOVER</p>
              <ul className="space-y-2.5 text-xs text-[#8E8474]">
                <li>
                  <button
                    onClick={() => navigateTo('frame-finder')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Frame Finder
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('face-guide')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Face Shape Guide
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('size-guide')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Size Guide
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('collections')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Collections
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('journal')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    The Journal
                  </button>
                </li>
              </ul>
            </div>

            {/* COMPANY */}
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-ultra font-semibold text-[#FDFBF7]">COMPANY</p>
              <ul className="space-y-2.5 text-xs text-[#8E8474]">
                <li>
                  <button
                    onClick={() => navigateTo('about')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    About VÉRANO
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('about')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Craftsmanship
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Showrooms
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Contact & Concierge
                  </button>
                </li>
              </ul>
            </div>

            {/* SUPPORT */}
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-ultra font-semibold text-[#FDFBF7]">SUPPORT</p>
              <ul className="space-y-2.5 text-xs text-[#8E8474]">
                <li>
                  <button
                    onClick={() => navigateTo('faq')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('faq')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Shipping & Delivery
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('faq')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    30-Day Returns
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('faq')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Lens Warranty
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigateTo('contact')}
                    className="hover:text-[#FDFBF7] transition-colors text-left"
                  >
                    Book Eyewear Stylist
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Payment Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#8E8474]">
        <div className="flex flex-wrap items-center gap-6">
          <p>© {new Date().getFullYear()} VÉRANO EYEWEAR. All rights reserved.</p>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="text-[11px]">Original contemporary eyewear atelier</span>
        </div>

        {/* Social Icons & Payment types */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4 text-white/60">
            <span className="hover:text-[#C5A880] transition-colors cursor-pointer" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </span>
            <span className="hover:text-[#C5A880] transition-colors cursor-pointer" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </span>
            <span className="hover:text-[#C5A880] transition-colors cursor-pointer" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </span>
          </div>

          <div className="h-4 w-px bg-white/15 hidden sm:block" />

          {/* Secure Payment icons pill */}
          <div className="flex items-center space-x-2 text-[10px] text-white/40 tracking-wider">
            <span>VISA</span>
            <span>•</span>
            <span>MASTERCARD</span>
            <span>•</span>
            <span>AMEX</span>
            <span>•</span>
            <span>APPLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
