import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Package, Truck, ArrowRight, Printer, Sparkles } from 'lucide-react';

export const OrderConfirmationView: React.FC = () => {
  const { lastOrder, navigateTo } = useStore();

  if (!lastOrder) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="font-serif text-2xl text-[#0E0D0C]">No recent order located</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-[#0E0D0C] text-[#FDFBF7] text-xs uppercase tracking-luxury font-semibold"
        >
          Return To Atelier Catalog
        </button>
      </div>
    );
  }

  const order = lastOrder;

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Success Banner */}
        <div className="bg-[#F3EFE6] border border-[#E8E2D5] p-8 sm:p-12 text-center rounded-xs space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#0E0D0C] text-[#C5A880] flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <p className="text-[11px] font-sans tracking-ultra uppercase text-[#8E8474] font-semibold">
            ORDER CONFIRMED & QUEUED FOR WORKSHOP PREPARATION
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight">
            Thank You, {order.customer.firstName}.
          </h1>

          <p className="text-xs sm:text-sm text-[#5C5449] max-w-md mx-auto leading-relaxed">
            Your bespoke eyewear order <strong className="font-mono text-[#0E0D0C]">{order.orderNumber}</strong> has been transmitted to our master opticians. A confirmation receipt has been dispatched to <strong>{order.customer.email}</strong>.
          </p>

          {/* Key Dates Badge */}
          <div className="pt-4 flex flex-wrap justify-center gap-6 text-xs text-[#5C5449] border-t border-[#E8E2D5] mt-6">
            <div>
              <span className="text-[#8E8474] block text-[10px] uppercase tracking-wider">Estimated Delivery:</span>
              <strong className="text-[#0E0D0C] font-semibold">{order.estimatedDelivery}</strong>
            </div>
            <div>
              <span className="text-[#8E8474] block text-[10px] uppercase tracking-wider">Courier Tracking:</span>
              <strong className="font-mono text-[#0E0D0C]">{order.trackingNumber}</strong>
            </div>
          </div>
        </div>

        {/* Order Details Receipt Box */}
        <div className="bg-white border border-[#E8E2D5] p-6 sm:p-8 rounded-xs space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-4">
            <h3 className="font-serif text-xl font-semibold text-[#0E0D0C]">
              Acquisition Summary
            </h3>
            <button
              onClick={() => window.print()}
              className="text-xs uppercase tracking-luxury text-[#8E8474] hover:text-[#0E0D0C] flex items-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Receipt</span>
            </button>
          </div>

          {/* Line Items */}
          <div className="divide-y divide-[#E8E2D5]">
            {order.items.map((item) => (
              <div key={item.id} className="py-4 flex items-center gap-4">
                <div className="w-16 h-16 bg-[#F3EFE6] border border-[#E8E2D5] shrink-0 p-1">
                  <img
                    src={item.selectedColor.images.front}
                    alt={item.product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 text-xs space-y-0.5">
                  <h4 className="font-serif font-semibold text-[#0E0D0C] text-sm">{item.product.name}</h4>
                  <p className="text-[#8E8474]">
                    Color: {item.selectedColor.name} • Size: {item.selectedSize}
                  </p>
                  <p className="text-[#5C5449] capitalize">
                    Lens: {item.lensType.replace('-', ' ')}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <span className="font-semibold text-[#0E0D0C]">${item.unitPrice * item.quantity} USD</span>
                  <span className="block text-[#8E8474] text-[10px]">Qty: {item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="pt-4 border-t border-[#E8E2D5] space-y-2 text-xs text-[#5C5449]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-[#0E0D0C] font-medium">${order.subtotal} USD</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-[#3E7B44]">
                <span>Privilege Discount</span>
                <span>-${order.discountAmount} USD</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-[#0E0D0C] font-medium">
                {order.shippingCost === 0 ? 'COMPLIMENTARY' : `$${order.shippingCost} USD`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Sales Tax</span>
              <span className="text-[#0E0D0C] font-medium">${order.taxAmount} USD</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#0E0D0C] pt-2 border-t border-[#E8E2D5]">
              <span>Total Paid</span>
              <span>${order.total} USD</span>
            </div>
          </div>

          {/* Destination */}
          <div className="pt-4 border-t border-[#E8E2D5] text-xs text-[#5C5449]">
            <span className="font-semibold text-[#0E0D0C] uppercase tracking-wider block mb-1">
              Shipping To:
            </span>
            <p>{order.customer.firstName} {order.customer.lastName}</p>
            <p>{order.customer.address}</p>
            <p>{order.customer.city}, {order.customer.state} {order.customer.postalCode}</p>
            <p>{order.customer.country}</p>
          </div>
        </div>

        {/* Next Steps CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigateTo('shop')}
            className="px-8 py-4 bg-[#0E0D0C] text-[#FDFBF7] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#2A2825] transition-colors flex items-center justify-center gap-2"
          >
            <span>Continue Exploring Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
