import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Toast } from './components/common/Toast';
import { SearchOverlay } from './components/common/SearchOverlay';
import { CartDrawer } from './components/cart/CartDrawer';
import { QuickViewModal } from './components/product/QuickViewModal';
import { VirtualTryOnModal } from './components/tryon/VirtualTryOnModal';
import { SizeGuideModal } from './components/guide/SizeGuideModal';

import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductDetailView } from './views/ProductDetailView';
import { CollectionsView } from './views/CollectionsView';
import { CollectionDetailView } from './views/CollectionDetailView';
import { FrameFinderView } from './views/FrameFinderView';
import { FaceGuideView } from './views/FaceGuideView';
import { WishlistView } from './views/WishlistView';
import { CheckoutView } from './views/CheckoutView';
import { OrderConfirmationView } from './views/OrderConfirmationView';
import { JournalView } from './views/JournalView';
import { JournalDetailView } from './views/JournalDetailView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { FaqView } from './views/FaqView';

const MainRouter: React.FC = () => {
  const { activeView } = useStore();

  // Scroll to top upon view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView]);

  const renderActiveView = () => {
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'shop':
      case 'sunglasses':
      case 'optical':
      case 'blue-light':
        return <ShopView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'collections':
        return <CollectionsView />;
      case 'collection-detail':
        return <CollectionDetailView />;
      case 'frame-finder':
        return <FrameFinderView />;
      case 'face-guide':
        return <FaceGuideView />;
      case 'wishlist':
        return <WishlistView />;
      case 'checkout':
        return <CheckoutView />;
      case 'order-confirmation':
        return <OrderConfirmationView />;
      case 'journal':
        return <JournalView />;
      case 'journal-detail':
        return <JournalDetailView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'faq':
        return <FaqView />;
      default:
        return <HomeView />;
    }
  };

  const isCheckoutOrConfirmation = activeView === 'checkout' || activeView === 'order-confirmation';

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#0E0D0C] antialiased selection:bg-[#0E0D0C] selection:text-[#FDFBF7]">
      {/* Global Toast Notifications */}
      <Toast />

      {/* Global Modals & Drawers */}
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />
      <VirtualTryOnModal />
      <SizeGuideModal />

      {/* Header (hidden in streamlined checkout if desired, or simplified) */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Global Footer */}
      {!isCheckoutOrConfirmation && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainRouter />
    </StoreProvider>
  );
}
