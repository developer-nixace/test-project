import { useState } from 'react';
import logoMark from '../assets/icons/logo-mark.svg';
import { useCart } from '../context/CartContext';

export default function Navbar({ searchQuery, onSearchChange }) {
  const { cartCount, openCart } = useCart();
  const [expanded, setExpanded] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top glass-nav">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#home">
          <img src={logoMark} alt="" width="36" height="36" className="brand-mark" />
          <span>
            Volt<span className="brand-accent">Sound</span>
          </span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNav"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded((v) => !v)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`} id="mainNav">
          <div className="mx-lg-4 my-3 my-lg-0 flex-grow-1" style={{ maxWidth: '420px' }}>
            <label className="visually-hidden" htmlFor="siteSearch">
              Search products
            </label>
            <div className="input-group input-group-nav">
              <span className="input-group-text border-0 bg-nav-search">
                <i className="bi bi-search" aria-hidden />
              </span>
              <input
                id="siteSearch"
                type="search"
                className="form-control border-0 bg-nav-search text-white shadow-none"
                placeholder="Search earbuds, neckbands, gaming…"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                autoComplete="off"
              />
            </div>
          </div>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <a className="nav-link" href="#categories" onClick={() => setExpanded(false)}>
                Categories
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#bestsellers" onClick={() => setExpanded(false)}>
                Best Sellers
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#shop" onClick={() => setExpanded(false)}>
                Shop
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#reviews" onClick={() => setExpanded(false)}>
                Reviews
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faq" onClick={() => setExpanded(false)}>
                FAQ
              </a>
            </li>
            <li className="nav-item ms-lg-2">
              <button
                type="button"
                className="btn btn-cart-pill w-100"
                onClick={() => {
                  openCart();
                  setExpanded(false);
                }}
              >
                <i className="bi bi-bag-fill me-2" aria-hidden />
                Cart
                <span className="cart-badge">{cartCount}</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
