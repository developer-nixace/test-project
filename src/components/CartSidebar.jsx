import { useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const {
    items,
    cartOpen,
    closeCart,
    total,
    removeLine,
    increment,
    decrement,
  } = useCart();

  useEffect(() => {
    if (!cartOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [cartOpen, closeCart]);

  const checkout = () => {
    window.alert('This is a static demo checkout.');
  };

  return (
    <>
      <div
        className={`cart-backdrop ${cartOpen ? 'is-open' : ''}`}
        role="presentation"
        onClick={closeCart}
      />
      <aside
        className={`cart-sidebar ${cartOpen ? 'is-open' : ''}`}
        aria-hidden={!cartOpen}
        aria-label="Shopping cart"
      >
        <div className="cart-sidebar-inner">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="h5 fw-bold mb-0">Your bag</h2>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary rounded-pill"
              onClick={closeCart}
            >
              Close
            </button>
          </div>

          {items.length === 0 ? (
            <p className="text-muted">
              Your cart is empty. Explore the shop section and tap Add on any model you like.
            </p>
          ) : (
            <ul className="list-unstyled cart-lines mb-0">
              {items.map((row) => (
                <li key={row.id} className="cart-line">
                  <img
                    src={row.image}
                    alt={row.name}
                    width="72"
                    height="72"
                    className="cart-line-img"
                  />
                  <div className="cart-line-body">
                    <div className="d-flex justify-content-between gap-2">
                      <div>
                        <p className="fw-semibold mb-1">{row.name}</p>
                        <p className="small text-muted mb-0">
                          ₹{row.price.toLocaleString('en-IN')} each
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-link btn-sm text-danger p-0 text-decoration-none"
                        onClick={() => removeLine(row.id)}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <div className="qty-control" role="group" aria-label={`Quantity for ${row.name}`}>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => decrement(row.id)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="qty-value">{row.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => increment(row.id)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="fw-bold">
                        ₹{(row.price * row.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="cart-footer mt-auto pt-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted">Subtotal</span>
              <span className="fw-semibold">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fw-bold">Total</span>
              <span className="h5 mb-0">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <p className="small text-muted">
              Taxes calculated at checkout in a live store. Here, totals reflect item prices only.
            </p>
            <button
              type="button"
              className="btn btn-danger w-100 rounded-pill py-2"
              disabled={items.length === 0}
              onClick={checkout}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
