export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="row g-4 gy-5">
          <div className="col-lg-4">
            <h2 className="h4 fw-bold mb-3">
              Volt<span className="brand-accent">Sound</span>
            </h2>
            <p className="text-white-50 mb-4">
              Premium wireless earbuds, neckbands, and gaming sets presented in a static React +
              Bootstrap storefront tuned for fast hosting and client-ready storytelling.
            </p>
            <div className="d-flex gap-3 footer-social" role="list">
              <a href="#home" className="social-icon" aria-label="VoltSound on Instagram">
                <i className="bi bi-instagram" aria-hidden />
              </a>
              <a href="#home" className="social-icon" aria-label="VoltSound on YouTube">
                <i className="bi bi-youtube" aria-hidden />
              </a>
              <a href="#home" className="social-icon" aria-label="VoltSound on X">
                <i className="bi bi-twitter" aria-hidden />
              </a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h3 className="footer-heading">Shop</h3>
            <a href="#shop">All products</a>
            <a href="#bestsellers">Best sellers</a>
            <a href="#offers">Current offers</a>
            <a href="#categories">Categories</a>
          </div>
          <div className="col-6 col-lg-2">
            <h3 className="footer-heading">Support</h3>
            <a href="#faq">FAQ</a>
            <a href="#reviews">Reviews</a>
            <a href="#newsletter">Newsletter</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="col-lg-4">
            <h3 className="footer-heading">Contact studio</h3>
            <p className="text-white-50 mb-1">care@voltsound-demo.com</p>
            <p className="text-white-50 mb-1">+91 80 4740 2200 · Mon–Sat · 10am to 7pm IST</p>
            <p className="text-white-50 small mb-0">
              Flagship experience center: Indiranagar, Bengaluru (fictional address for demo purposes).
            </p>
          </div>
        </div>
        <hr />
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small text-white-50">
          <p className="mb-0">© {new Date().getFullYear()} VoltSound Demo Store. All rights reserved.</p>
          <p className="mb-0">Privacy · Terms · Cookie preferences (static copy)</p>
        </div>
      </div>
    </footer>
  );
}
