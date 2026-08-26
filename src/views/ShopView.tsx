import React from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';

export const ShopView: React.FC = () => {
  const { activeView, selectedCategoryFilter } = useStore();

  let category = selectedCategoryFilter;
  let title = 'Complete Eyewear Archive';
  let subtitle = 'Contemporary optical frames, UV400 sunglasses, and anti-glare blue light spectacles handcrafted in limited editions.';

  if (activeView === 'sunglasses') {
    category = 'sunglasses';
    title = 'Sunglasses Collection';
    subtitle = 'Statement silhouettes fitted with high-definition polarized sun lenses and complete UV400 protection.';
  } else if (activeView === 'optical') {
    category = 'optical';
    title = 'Optical Frames';
    subtitle = 'Engineered for daily prescription comfort with ergonomic weight distribution and handcrafted Italian acetates.';
  } else if (activeView === 'blue-light') {
    category = 'blue-light';
    title = 'Blue Light Eyewear';
    subtitle = 'Crystal clear optical lenses calibrated to filter high-energy digital glare and prevent visual fatigue.';
  }

  return (
    <div className="bg-[#FDFBF7] min-h-screen">
      <ProductGrid
        products={PRODUCTS}
        initialCategory={category}
        pageTitle={title}
        pageSubtitle={subtitle}
      />
    </div>
  );
};
