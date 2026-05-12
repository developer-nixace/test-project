import heroAirdopes from "../assets/banners/hero-airdopes-ai.png";

const FEATURES = [
  { label: '50+ Hours Battery', icon: 'bi-battery-charging' },
  { label: 'Hybrid ANC', icon: 'bi-soundwave' },
  { label: 'Fast Charging', icon: 'bi-lightning-charge-fill' },
  { label: '1 Year Warranty', icon: 'bi-shield-check' },
];

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-inner">
        <div className="row align-items-center hero-row gy-4 gy-lg-0">
          <div className="col-12 col-lg-5 hero-col-text">
            <p className="hero-badge">WIRELESS AUDIO • PREMIUM SOUND</p>
            <h1 className="hero-title">
              <span className="hero-title-block">Power Your Day</span>
              <span className="hero-title-block">With Premium</span>
              <span className="hero-title-block hero-title-accent">Sound.</span>
            </h1>
            <p className="hero-lede">
              Shop wireless earbuds and neckbands designed for deep bass, clear calls, fast charging,
              and all-day comfort.
            </p>
            <div className="hero-actions">
              <a href="#shop" className="btn btn-lg rounded-pill px-4 hero-btn-primary">
                Shop Collection
              </a>
              <a href="#features" className="btn btn-outline-light btn-lg rounded-pill px-4 hero-btn-secondary">
                Explore Features
              </a>
            </div>
            <ul className="hero-features list-unstyled mb-0">
              {FEATURES.map((f) => (
                <li key={f.label} className="hero-feature-item">
                  <span className="hero-feature-icon" aria-hidden="true">
                    <i className={`bi ${f.icon}`} />
                  </span>
                  <span className="hero-feature-label">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-12 col-lg-7 hero-col-visual">
            <div className="hero-visual">
              <img
                src={heroAirdopes}
                alt="Premium wireless earbuds and neckbands"
                className="hero-ai-image"
              />
              <div className="hero-discount-badge" aria-label="Up to 45 percent off">
                <span>UP TO</span>
                <strong>45%</strong>
                <span>OFF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
