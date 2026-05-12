import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductDetailModal({ product, onClose }) {
  const { addToCart } = useCart();

  useEffect(() => {
    if (!product) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="vs-product-modal" role="presentation" onClick={onClose}>
      <div
        className="vs-product-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="productDetailTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="product-modal-card bg-white shadow-lg">
          <div className="p-4 border-bottom d-flex justify-content-between align-items-start gap-3">
            <div>
              <p className="small text-uppercase fw-bold text-muted mb-1">{product.category}</p>
              <h2 className="h4 fw-bold mb-0" id="productDetailTitle">
                {product.name}
              </h2>
            </div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close details"
              onClick={onClose}
            />
          </div>
          <div className="p-4 modal-body-scroll">
            <div className="row g-4">
              <div className="col-md-5">
                <div className="detail-img-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="detail-img"
                    width={640}
                    height={480}
                  />
                </div>
                <ul className="list-unstyled small text-muted mt-3 mb-0">
                  <li>
                    <strong className="text-dark">Finish:</strong> {product.color}
                  </li>
                  <li>
                    <strong className="text-dark">Battery:</strong> {product.battery}
                  </li>
                  <li>
                    <strong className="text-dark">Rating:</strong> {product.rating.toFixed(1)} / 5
                  </li>
                </ul>
              </div>
              <div className="col-md-7">
                <p className="text-muted">{product.description}</p>
                <h3 className="h6 fw-bold text-uppercase letter-spacing-1">Highlights</h3>
                <ul className="spec-list">
                  {product.specs.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="d-flex flex-wrap align-items-center gap-3 mt-4">
                  <div>
                    <span className="price h4 mb-0">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="old-price ms-2">
                      ₹{product.oldPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger rounded-pill px-4"
                    onClick={() => {
                      addToCart(product);
                      onClose();
                    }}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
