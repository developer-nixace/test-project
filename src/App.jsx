import { useState, useCallback } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import BestSellers from './components/BestSellers';
import ProductGrid from './components/ProductGrid';
import Offers from './components/Offers';
import Features from './components/Features';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import ProductDetailModal from './components/ProductDetailModal';

function AppInner() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [detailProduct, setDetailProduct] = useState(null);

  const onQuickView = useCallback((product) => {
    setDetailProduct(product);
  }, []);

  return (
    <>
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main>
        <Hero />
        <Categories activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
        <BestSellers onQuickView={onQuickView} />
        <ProductGrid
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onQuickView={onQuickView}
        />
        <Offers />
        <Features />
        <Reviews />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
      <CartSidebar />
      <ProductDetailModal product={detailProduct} onClose={() => setDetailProduct(null)} />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}
