import saleSpotlight from '../assets/banners/sale-spotlight.jpg';

export default function Offers() {
  return (
    <section id="offers" className="section-padding bg-offers">
      <div className="container">
        <div className="row g-0 offer-row align-items-stretch overflow-hidden rounded-4 shadow-lg">
          <div className="col-lg-5 offer-visual">
            <div className="offer-image-wrap offer-media">
              <img
                src={saleSpotlight}
                alt="VoltSound wireless neckband on sale"
                className="offer-img offer-image"
                width={800}
                height={640}
                loading="lazy"
              />
            </div>
          </div>
          <div className="col-lg-7 offer-copy text-white p-4 p-lg-5 d-flex flex-column justify-content-center">
            <span className="eyebrow">Spring savings event</span>
            <h2 className="display-5 fw-bold mt-3">
              Bundle a flagship ANC set with any neckband and save an extra 12% instantly.
            </h2>
            <p className="text-white-50 lead mb-4">
              Discount auto-applies in cart for qualifying pairs while inventory lasts. Perfect for
              upgrading your commute pair and keeping a backup for the gym.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a href="#shop" className="btn btn-light btn-lg rounded-pill px-4">
                Shop the sale
              </a>
              <a href="#faq" className="btn btn-outline-light btn-lg rounded-pill px-4">
                Read offer rules
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
