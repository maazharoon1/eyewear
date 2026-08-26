import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShieldCheck, Lock, Truck, CreditCard, Check, ArrowRight, ArrowLeft } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    promoCode,
    discountPercentage,
    shippingThreshold,
    placeOrder,
    navigateTo
  } = useStore();

  const [formData, setFormData] = useState({
    firstName: 'Genevieve',
    lastName: 'Laurent',
    email: 'genevieve.laurent@example.com',
    phone: '+1 (555) 382-9901',
    address: '452 Mercer Street, Apt 6B',
    city: 'New York',
    state: 'NY',
    postalCode: '10013',
    country: 'United States',
    shippingMethod: 'standard', // standard | express | concierge
    paymentMethod: 'card', // card | apple-pay | klarna
    cardNumber: '4532 •••• •••• 8821',
    cardExp: '08/28',
    cardCvc: '492',
    isGift: false,
    giftMessage: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <h2 className="font-serif text-2xl text-[#0E0D0C]">Your bag is currently empty</h2>
        <p className="text-xs text-[#8E8474]">Add frames to your cart before proceeding to checkout.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs uppercase tracking-luxury font-semibold"
        >
          Explore Catalog
        </button>
      </div>
    );
  }

  const discountAmount = Math.round((cartSubtotal * discountPercentage) / 100);
  const shippingCost =
    cartSubtotal >= shippingThreshold || formData.shippingMethod === 'standard'
      ? 0
      : formData.shippingMethod === 'express'
      ? 18
      : 35;
  const taxableSubtotal = cartSubtotal - discountAmount;
  const estimatedTax = Math.round(taxableSubtotal * 0.08); // 8% sales tax
  const grandTotal = taxableSubtotal + shippingCost + estimatedTax;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      placeOrder(formData);
      setIsProcessing(false);
      navigateTo('order-confirmation');
    }, 1200);
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-6 mb-10">
          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#5C5449] hover:text-[#0E0D0C]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return To Store</span>
          </button>

          <div className="flex items-center gap-2 text-xs uppercase tracking-ultra text-[#3E7B44] font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>256-Bit Encrypted Secure Atelier Checkout</span>
          </div>
        </div>

        {/* Main Grid: Form (7 cols) + Summary (5 cols) */}
        <form onSubmit={handleSubmitOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Checkout Information Form */}
            <div className="lg:col-span-7 space-y-10">
              {/* 1. Contact Information */}
              <div className="space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#0E0D0C] flex items-center justify-between">
                  <span>1. Contact Details</span>
                  <span className="text-xs font-sans text-[#8E8474] font-normal">Order updates will be sent here</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      Phone Number (Delivery Notifications) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="space-y-4 pt-6 border-t border-[#E8E2D5]">
                <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                  2. Shipping Destination
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      Street Address & Apt / Suite *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                        State / Region *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                        Postal Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        className="w-full bg-white border border-[#E8E2D5] p-3 text-xs focus:border-[#0E0D0C] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Shipping Method */}
              <div className="space-y-4 pt-6 border-t border-[#E8E2D5]">
                <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                  3. Delivery Preference
                </h3>

                <div className="space-y-3 text-xs">
                  <label
                    className={`p-4 border flex items-center justify-between cursor-pointer transition-all ${
                      formData.shippingMethod === 'standard'
                        ? 'border-[#0E0D0C] bg-[#F3EFE6]'
                        : 'border-[#E8E2D5] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="standard"
                        checked={formData.shippingMethod === 'standard'}
                        onChange={(e) => setFormData({ ...formData, shippingMethod: e.target.value })}
                        className="accent-[#0E0D0C]"
                      />
                      <div>
                        <span className="font-semibold text-[#0E0D0C] block">
                          Complimentary Insured Courier (3-5 Business Days)
                        </span>
                        <span className="text-[#8E8474] text-[11px]">
                          Signature required on delivery
                        </span>
                      </div>
                    </div>
                    <span className="font-semibold text-[#3E7B44]">FREE</span>
                  </label>

                  <label
                    className={`p-4 border flex items-center justify-between cursor-pointer transition-all ${
                      formData.shippingMethod === 'express'
                        ? 'border-[#0E0D0C] bg-[#F3EFE6]'
                        : 'border-[#E8E2D5] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value="express"
                        checked={formData.shippingMethod === 'express'}
                        onChange={(e) => setFormData({ ...formData, shippingMethod: e.target.value })}
                        className="accent-[#0E0D0C]"
                      />
                      <div>
                        <span className="font-semibold text-[#0E0D0C] block">
                          Express Air Priority (1-2 Business Days)
                        </span>
                        <span className="text-[#8E8474] text-[11px]">
                          Dispatched within 12 hours from Cadore atelier
                        </span>
                      </div>
                    </div>
                    <span className="font-semibold text-[#0E0D0C]">$18 USD</span>
                  </label>
                </div>
              </div>

              {/* 4. Payment Method */}
              <div className="space-y-4 pt-6 border-t border-[#E8E2D5]">
                <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                  4. Payment Method
                </h3>

                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    className={`p-3 border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      formData.paymentMethod === 'card'
                        ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7]'
                        : 'border-[#E8E2D5] bg-white text-[#5C5449]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'apple-pay' })}
                    className={`p-3 border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                      formData.paymentMethod === 'apple-pay'
                        ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7]'
                        : 'border-[#E8E2D5] bg-white text-[#5C5449]'
                    }`}
                  >
                    <span>Apple Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'klarna' })}
                    className={`p-3 border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                      formData.paymentMethod === 'klarna'
                        ? 'border-[#0E0D0C] bg-[#0E0D0C] text-[#FDFBF7]'
                        : 'border-[#E8E2D5] bg-white text-[#5C5449]'
                    }`}
                  >
                    <span>Klarna (4x)</span>
                  </button>
                </div>

                {/* Card Fields */}
                {formData.paymentMethod === 'card' && (
                  <div className="p-4 bg-[#F3EFE6] border border-[#E8E2D5] space-y-3 text-xs">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full bg-white border border-[#E8E2D5] p-2.5 text-xs font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                          Expiration (MM/YY)
                        </label>
                        <input
                          type="text"
                          value={formData.cardExp}
                          onChange={(e) => setFormData({ ...formData, cardExp: e.target.value })}
                          className="w-full bg-white border border-[#E8E2D5] p-2.5 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#0E0D0C] mb-1">
                          Security CVC
                        </label>
                        <input
                          type="text"
                          value={formData.cardCvc}
                          onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                          className="w-full bg-white border border-[#E8E2D5] p-2.5 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Order Summary & Placement (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F3EFE6] border border-[#E8E2D5] p-6 sm:p-8 rounded-xs space-y-6">
                <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
                  Order Summary ({cart.length})
                </h3>

                {/* Items List */}
                <div className="divide-y divide-[#E8E2D5] max-h-64 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3 flex items-center gap-3 first:pt-0 last:pb-0">
                      <div className="w-14 h-14 bg-white border border-[#E8E2D5] overflow-hidden shrink-0">
                        <img
                          src={item.selectedColor.images.front}
                          alt={item.product.name}
                          className="w-full h-full object-contain p-1"
                        />
                      </div>
                      <div className="flex-1 min-w-0 text-xs">
                        <h4 className="font-serif font-semibold text-[#0E0D0C] truncate">
                          {item.product.name} × {item.quantity}
                        </h4>
                        <p className="text-[11px] text-[#8E8474]">
                          {item.selectedColor.name} • {item.selectedSize}
                        </p>
                        <p className="text-[10px] text-[#5C5449] capitalize">
                          {item.lensType.replace('-', ' ')}
                        </p>
                      </div>
                      <span className="font-semibold text-xs text-[#0E0D0C]">
                        ${item.unitPrice * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2 pt-4 border-t border-[#E8E2D5] text-xs text-[#5C5449]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-[#0E0D0C] font-semibold">${cartSubtotal} USD</span>
                  </div>

                  {discountPercentage > 0 && (
                    <div className="flex justify-between text-[#3E7B44]">
                      <span>Courtesy Privilege ({promoCode})</span>
                      <span>-${discountAmount} USD</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-[#0E0D0C] font-semibold">
                      {shippingCost === 0 ? 'COMPLIMENTARY' : `$${shippingCost} USD`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Estimated Sales Tax (8%)</span>
                    <span className="text-[#0E0D0C] font-semibold">${estimatedTax} USD</span>
                  </div>

                  <div className="flex justify-between text-base font-semibold text-[#0E0D0C] pt-3 border-t border-[#E8E2D5]">
                    <span>Total Amount</span>
                    <span>${grandTotal} USD</span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  id="checkout-submit-btn"
                  className="w-full py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors flex items-center justify-center gap-2 shadow-lg disabled:opacity-70"
                >
                  {isProcessing ? (
                    <span>Transmitting Order to Atelier...</span>
                  ) : (
                    <>
                      <span>Authorize Payment — ${grandTotal} USD</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Guarantee pillars */}
                <div className="space-y-2 pt-2 border-t border-[#E8E2D5] text-[11px] text-[#5C5449]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>30-Day At-Home Trial with Free Returns</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>Fully insured against transit damage</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
