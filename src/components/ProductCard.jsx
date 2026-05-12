import { useCart } from '../context/CartContext';

function discountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const savePct = discountPercent(product.price, product.oldPrice);

  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <article className="product-card h-100 d-flex flex-column">
        <div className="product-card-media">
          <span className="product-card-tag">{product.tag}</span>
          <button type="button" className="product-card-wish" aria-label="Save for later">
            <i className="bi bi-heart" aria-hidden />
          </button>
          <button
            type="button"
            className="product-thumb-btn"
            onClick={() => onQuickView(product)}
          >
            <span className="product-thumb-shine" aria-hidden="true" />
            <img
              src={product.image}
              alt={product.name}
              className="product-img"
              width={640}
              height={480}
              loading="lazy"
            />
          </button>
        </div>
        <div className="product-card-body d-flex flex-column flex-grow-1">
          <div className="product-card-meta d-flex justify-content-between align-items-center gap-2">
            <span className="product-card-category">{product.category}</span>
            <span className="product-card-rating">
              <i className="bi bi-star-fill" aria-hidden />
              {product.rating.toFixed(1)}
            </span>
          </div>
          <h3 className="product-card-title">{product.name}</h3>
          <p className="product-card-desc text-muted flex-grow-1">{product.shortDescription}</p>
          <div className="product-card-footer mt-auto">
            <div className="product-card-priceblock">
              <div className="product-card-prices d-flex flex-wrap align-items-baseline gap-2">
                <span className="product-card-price">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="product-card-oldprice">
                  ₹{product.oldPrice.toLocaleString('en-IN')}
                </span>
                {savePct > 0 ? (
                  <span className="product-card-save">Save {savePct}%</span>
                ) : null}
              </div>
              <div className="product-card-actions">
                <button
                  type="button"
                  className="btn btn-outline-dark rounded-pill product-card-btn product-card-btn-details"
                  onClick={() => onQuickView(product)}
                >
                  Details
                </button>
                <button
                  type="button"
                  className="btn btn-dark rounded-pill product-card-btn product-card-btn-add"
                  onClick={() => addToCart(product)}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
