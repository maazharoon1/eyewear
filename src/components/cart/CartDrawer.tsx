import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Tag, ShoppingBag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    removeFromCart,
    updateCartQuantity,
    navigateTo,
    promoCode,
    discountPercentage,
    applyPromoCode,
    shippingThreshold,
    freeShippingProgress
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ success: boolean; message: string } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      const res = applyPromoCode(promoInput);
      setPromoFeedback(res);
    }
  };

  const discountAmount = Math.round((cartSubtotal * discountPercentage) / 100);
  const finalTotal = cartSubtotal - discountAmount;
  const remainingForFreeShipping = Math.max(0, shippingThreshold - cartSubtotal);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3 }}
          className="relative w-full max-w-md bg-[#FDFBF7] h-full shadow-2xl flex flex-col justify-between z-10 border-l border-[#E8E2D5]"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#E8E2D5] flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                Your Shopping Bag
              </h3>
              <p className="text-xs text-[#8E8474] uppercase tracking-wider mt-0.5">
                {cartCount} {cartCount === 1 ? 'Frame' : 'Frames'} Selected
              </p>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              className="p-2 text-[#0E0D0C] hover:text-[#8E8474] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Shipping Progress Bar */}
          <div className="bg-[#F3EFE6] px-6 py-3 border-b border-[#E8E2D5]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-[#0E0D0C]">
                {cartSubtotal >= shippingThreshold
                  ? '🎉 Complimentary Express Shipping Unlocked!'
                  : `Add $${remainingForFreeShipping} for Complimentary Shipping`}
              </span>
              <span className="text-[11px] text-[#8E8474]">{freeShippingProgress}%</span>
            </div>
            <div className="w-full bg-[#E8E2D5] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#0E0D0C] h-full transition-all duration-500 ease-out rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Line Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 pb-6 border-b border-[#E8E2D5] last:border-b-0"
                >
                  {/* Product Image */}
                  <div className="w-20 h-24 bg-[#F3EFE6] border border-[#E8E2D5] shrink-0 overflow-hidden">
                    <img
                      src={item.selectedColor.images.front}
                      alt={item.product.name}
                      className="w-full h-full object-contain p-1"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif text-sm font-semibold text-[#0E0D0C]">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-[#8E8474] hover:text-[#B23B3B] transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-[#8E8474] mt-0.5">
                        Color: {item.selectedColor.name} • Size: {item.selectedSize}
                      </p>
                      <p className="text-[11px] text-[#5C5449] capitalize">
                        Lens: {item.lensType.replace('-', ' ')}
                      </p>
                    </div>

                    {/* Quantity & Unit Price */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-[#E8E2D5] bg-white">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-[#F3EFE6] text-[#0E0D0C]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-[#F3EFE6] text-[#0E0D0C]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-sm font-semibold text-[#0E0D0C]">
                        ${item.unitPrice * item.quantity}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F3EFE6] flex items-center justify-center mx-auto text-[#8E8474]">
                  <ShoppingBag className="w-8 h-8 stroke-1" />
                </div>
                <h4 className="font-serif text-lg text-[#0E0D0C]">Your bag is currently empty</h4>
                <p className="text-xs text-[#8E8474] max-w-xs mx-auto">
                  Discover handcrafted Italian acetate silhouettes and Japanese titanium frames.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('shop');
                  }}
                  className="px-6 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            )}
          </div>

          {/* Footer Calculations & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#F3EFE6] border-t border-[#E8E2D5] space-y-4">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyCode} className="space-y-1.5">
                <div className="flex">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8E8474]" />
                    <input
                      type="text"
                      placeholder="PROMO CODE (e.g. WELCOME15)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full bg-white border border-[#E8E2D5] pl-9 pr-3 py-2 text-xs uppercase tracking-wider placeholder-[#8E8474] focus:outline-none focus:border-[#0E0D0C]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs uppercase tracking-wider font-semibold hover:bg-[#2A2825] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`text-[11px] ${
                      promoFeedback.success ? 'text-[#3E7B44]' : 'text-[#B23B3B]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#5C5449] pt-2 border-t border-[#E8E2D5]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#0E0D0C] font-medium">${cartSubtotal}</span>
                </div>
                {discountPercentage > 0 && (
                  <div className="flex justify-between text-[#3E7B44]">
                    <span>Courtesy Privilege ({promoCode})</span>
                    <span>-${discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="text-[#0E0D0C] font-medium">
                    {cartSubtotal >= shippingThreshold ? 'COMPLIMENTARY' : '$15.00'}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#0E0D0C] pt-2 border-t border-[#E8E2D5]">
                  <span>Total</span>
                  <span>${finalTotal} USD</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="cart-checkout-cta"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout');
                }}
                className="w-full py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>Proceed To Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* At-Home Trial guarantee badge */}
              <div className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-wider text-[#8E8474]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>30-Day At-Home Trial • Free Exchanges</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
