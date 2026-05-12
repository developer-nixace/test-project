import { useMemo, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

const PRICE_FILTERS = [
  { id: 'all', label: 'Any price' },
  { id: 'under1000', label: 'Under ₹1,000' },
  { id: '1000-1500', label: '₹1,000 – ₹1,500' },
  { id: '1500-2500', label: '₹1,500 – ₹2,500' },
  { id: 'over2500', label: 'Above ₹2,500' },
];

function priceMatches(tier, price) {
  switch (tier) {
    case 'under1000':
      return price < 1000;
    case '1000-1500':
      return price >= 1000 && price <= 1500;
    case '1500-2500':
      return price > 1500 && price <= 2500;
    case 'over2500':
      return price > 2500;
    default:
      return true;
  }
}

export default function ProductGrid({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onQuickView,
}) {
  const [priceTier, setPriceTier] = useState('all');

  useEffect(() => {
    setPriceTier('all');
  }, [activeCategory, searchQuery]);

  const categoryButtons = useMemo(
    () => ['All', 'True Wireless', 'Neckband', 'Gaming', 'ANC Series'],
    [],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      const priceOk = priceMatches(priceTier, p.price);
      const searchOk =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return catOk && priceOk && searchOk;
    });
  }, [activeCategory, priceTier, searchQuery]);

  return (
    <section id="shop" className="section-padding bg-shop">
      <div className="container">
        <div className="text-center mb-5 mx-auto" style={{ maxWidth: '720px' }}>
          <span className="section-kicker section-kicker-dark">Full catalog</span>
          <h2 className="display-5 fw-bold mt-2">Wireless earbuds built for real routines</h2>
          <p className="text-muted mb-0">
            Filter by category and price, search by model name, then open any card for a closer look
            at specs before you add to cart.
          </p>
        </div>

        <div className="filter-panel row g-3 align-items-start mb-4 text-start">
          <div className="col-12 col-lg-6">
            <p className="small text-uppercase fw-bold text-muted mb-2">Category</p>
            <div className="d-flex flex-wrap gap-2 justify-content-start">
              {categoryButtons.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`btn rounded-pill px-3 btn-sm ${
                    activeCategory === c ? 'btn-danger' : 'btn-outline-dark'
                  }`}
                  onClick={() => onCategoryChange(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <p className="small text-uppercase fw-bold text-muted mb-2">Price</p>
            <div className="filter-price-buttons d-flex justify-content-start">
              {PRICE_FILTERS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`btn rounded-pill px-3 btn-sm ${
                    priceTier === p.id ? 'btn-dark' : 'btn-outline-secondary'
                  }`}
                  onClick={() => setPriceTier(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-shop text-center py-5 rounded-4">
            <h3 className="h4 fw-bold">No products match these filters</h3>
            <p className="text-muted mb-4">
              Try widening the price range, switching category to All, or shortening your search.
            </p>
            <button
              type="button"
              className="btn btn-danger rounded-pill px-4"
              onClick={() => {
                onCategoryChange('All');
                setPriceTier('all');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="row g-4 product-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
