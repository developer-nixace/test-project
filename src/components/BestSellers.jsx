import { useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function BestSellers({ onQuickView }) {
  const list = useMemo(
    () => PRODUCTS.filter((p) => p.bestseller).slice(0, 4),
    [],
  );

  return (
    <section
      id="bestsellers"
      className="section-padding bestsellers-section border-top border-bottom border-dark-subtle"
    >
      <div className="container">
        <div className="bestsellers-header d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-4 mb-4 mb-lg-5">
          <div className="bestsellers-header-copy">
            <span className="bestsellers-eyebrow">Best sellers</span>
            <h2 className="bestsellers-title mt-2 mb-0">Crowd favorites flying off the shelf</h2>
          </div>
          <a href="#shop" className="btn bestsellers-cta align-self-start align-self-lg-end">
            Browse all models
            <i className="bi bi-arrow-up-right ms-2" aria-hidden />
          </a>
        </div>
        <div className="row g-4 bestsellers-grid product-grid">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </div>
    </section>
  );
}
