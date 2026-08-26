import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, ActiveView, CollectionName, Category, ProductColorOption, FrameSize, LensType, LensTreatment, PrescriptionDetails } from '../types';
import { PRODUCTS } from '../data/products';

interface StoreContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  selectedProductId: string | null;
  selectedCollectionId: CollectionName | null;
  selectedJournalSlug: string | null;
  selectedCategoryFilter: Category | 'all' | 'new-arrivals' | 'best-sellers';
  
  // Navigation actions
  navigateTo: (view: ActiveView, options?: { productId?: string; collectionId?: CollectionName; journalSlug?: string; categoryFilter?: Category | 'all' | 'new-arrivals' | 'best-sellers' }) => void;
  openProductDetail: (productId: string) => void;
  openCollectionDetail: (collectionId: CollectionName) => void;
  openJournalArticle: (slug: string) => void;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    selectedColor: ProductColorOption,
    selectedSize: FrameSize,
    lensType: LensType,
    lensPrice: number,
    lensTreatment: LensTreatment[],
    prescriptionDetails?: PrescriptionDetails,
    quantity?: number
  ) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  promoCode: string;
  discountPercentage: number;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  shippingThreshold: number;
  freeShippingProgress: number;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  wishlistCount: number;

  // Modals & Overlays
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isTryOnOpen: boolean;
  setIsTryOnOpen: (open: boolean) => void;
  tryOnProduct: Product | null;
  openTryOn: (product?: Product) => void;
  isQuickViewOpen: boolean;
  setIsQuickViewOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;

  // Orders
  lastOrder: Order | null;
  orders: Order[];
  placeOrder: (customer: any) => Order;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Recent Views
  recentViewedIds: string[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('vera-01');
  const [selectedCollectionId, setSelectedCollectionId] = useState<CollectionName | null>('signature');
  const [selectedJournalSlug, setSelectedJournalSlug] = useState<string | null>('how-to-choose-the-right-frame-shape');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<Category | 'all' | 'new-arrivals' | 'best-sellers'>('all');

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [tryOnProduct, setTryOnProduct] = useState<Product | null>(PRODUCTS[0]);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Promo Code
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);

  // Storage states
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('verano_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('verano_wishlist');
      return saved ? JSON.parse(saved) : ['vera-01', 'noir-02'];
    } catch {
      return ['vera-01', 'noir-02'];
    }
  });

  const [recentViewedIds, setRecentViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('verano_recent');
      return saved ? JSON.parse(saved) : ['vera-01', 'noir-02', 'lune-03'];
    } catch {
      return ['vera-01', 'noir-02', 'lune-03'];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('verano_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('verano_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('verano_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('verano_recent', JSON.stringify(recentViewedIds));
    } catch {}
  }, [recentViewedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('verano_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, selectedProductId, selectedCollectionId, selectedJournalSlug]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const navigateTo = (
    view: ActiveView,
    options?: {
      productId?: string;
      collectionId?: CollectionName;
      journalSlug?: string;
      categoryFilter?: Category | 'all' | 'new-arrivals' | 'best-sellers';
    }
  ) => {
    if (options?.productId) {
      setSelectedProductId(options.productId);
      // Track recently viewed
      setRecentViewedIds((prev) => [options.productId!, ...prev.filter((id) => id !== options.productId)].slice(0, 8));
    }
    if (options?.collectionId) setSelectedCollectionId(options.collectionId);
    if (options?.journalSlug) setSelectedJournalSlug(options.journalSlug);
    if (options?.categoryFilter) setSelectedCategoryFilter(options.categoryFilter);

    setActiveView(view);
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setIsQuickViewOpen(false);
  };

  const openProductDetail = (productId: string) => {
    navigateTo('product-detail', { productId });
  };

  const openCollectionDetail = (collectionId: CollectionName) => {
    navigateTo('collection-detail', { collectionId });
  };

  const openJournalArticle = (slug: string) => {
    navigateTo('journal-detail', { journalSlug: slug });
  };

  const openTryOn = (product?: Product) => {
    if (product) {
      setTryOnProduct(product);
    } else if (selectedProductId) {
      const p = PRODUCTS.find((item) => item.id === selectedProductId);
      if (p) setTryOnProduct(p);
    } else {
      setTryOnProduct(PRODUCTS[0]);
    }
    setIsTryOnOpen(true);
  };

  const openQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  // Cart operations
  const addToCart = (
    product: Product,
    selectedColor: ProductColorOption,
    selectedSize: FrameSize,
    lensType: LensType,
    lensPrice: number,
    lensTreatment: LensTreatment[],
    prescriptionDetails?: PrescriptionDetails,
    quantity: number = 1
  ) => {
    const unitPrice = product.price + lensPrice;
    const itemUniqueId = `${product.id}-${selectedColor.code}-${selectedSize}-${lensType}-${lensTreatment.join(',')}-${prescriptionDetails ? 'rx' : 'std'}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === itemUniqueId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          id: itemUniqueId,
          productId: product.id,
          product,
          selectedColor,
          selectedSize,
          lensType,
          lensPrice,
          lensTreatment,
          prescriptionDetails,
          quantity,
          unitPrice
        };
        return [...prev, newItem];
      }
    });

    setIsCartOpen(true);
    showToast(`Added ${product.name} (${selectedColor.name}) to your cart.`);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Item removed from cart.');
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyPromoCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'VERANO15' || trimmed === 'WELCOME15') {
      setPromoCode(trimmed);
      setDiscountPercentage(15);
      return { success: true, message: '15% luxury courtesy discount applied!' };
    }
    if (trimmed === 'VIP20') {
      setPromoCode(trimmed);
      setDiscountPercentage(20);
      return { success: true, message: '20% VIP collector discount applied!' };
    }
    if (trimmed === 'FREESHIP') {
      setPromoCode(trimmed);
      setDiscountPercentage(5);
      return { success: true, message: 'Courtesy discount applied!' };
    }
    return { success: false, message: 'Invalid promo code. Try WELCOME15.' };
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Frame removed from your wishlist.');
        return prev.filter((id) => id !== productId);
      } else {
        const prod = PRODUCTS.find((p) => p.id === productId);
        showToast(`Saved ${prod?.name || 'frame'} to your wishlist.`);
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Cart calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
  const shippingThreshold = 150;
  const freeShippingProgress = Math.min(100, Math.round((cartSubtotal / shippingThreshold) * 100));

  // Place Order
  const placeOrder = (customer: any): Order => {
    const discountAmount = Math.round((cartSubtotal * discountPercentage) / 100);
    const shippingCost = cartSubtotal >= 150 || customer.shippingMethod === 'standard' ? 0 : customer.shippingMethod === 'express' ? 18 : 35;
    const taxableAmount = cartSubtotal - discountAmount;
    const taxAmount = Math.round(taxableAmount * 0.08); // 8% sales tax
    const total = taxableAmount + shippingCost + taxAmount;

    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `VRN-${randomDigits}-US`;
    const trackingNumber = `TRK-VRN-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + (customer.shippingMethod === 'express' ? 2 : customer.shippingMethod === 'concierge' ? 1 : 4));

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items: [...cart],
      subtotal: cartSubtotal,
      shippingCost,
      discountAmount,
      taxAmount,
      total,
      customer,
      trackingNumber,
      status: 'confirmed',
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    };

    setLastOrder(newOrder);
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setPromoCode('');
    setDiscountPercentage(0);

    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedProductId,
        selectedCollectionId,
        selectedJournalSlug,
        selectedCategoryFilter,
        navigateTo,
        openProductDetail,
        openCollectionDetail,
        openJournalArticle,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        promoCode,
        discountPercentage,
        applyPromoCode,
        shippingThreshold,
        freeShippingProgress,
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount: wishlist.length,
        isSearchOpen,
        setIsSearchOpen,
        isTryOnOpen,
        setIsTryOnOpen,
        tryOnProduct,
        openTryOn,
        isQuickViewOpen,
        setIsQuickViewOpen,
        quickViewProduct,
        openQuickView,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        lastOrder,
        orders,
        placeOrder,
        toastMessage,
        showToast,
        recentViewedIds
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
