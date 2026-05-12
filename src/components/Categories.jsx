import { CATEGORIES } from '../data/products';

export default function Categories({ activeCategory, onSelectCategory }) {
  const cards = CATEGORIES.filter((c) => c.slug !== 'All');

  return (
    <section id="categories" className="section-padding section-dark">
      <div className="container">
        <div className="row align-items-end g-4 mb-4">
          <div className="col-lg-8">
            <span className="section-kicker">Shop by style</span>
            <h2 className="display-5 fw-bold text-white mt-2 mb-0">
              Pick your lane—studio silence, gym energy, or all-day neckband comfort.
            </h2>
          </div>
          <div className="col-lg-4 text-lg-end">
            <a href="#shop" className="link-light text-decoration-none fw-semibold">
              View full catalog <i className="bi bi-arrow-right ms-1" aria-hidden />
            </a>
          </div>
        </div>
        <div className="row g-4">
          {cards.map((cat) => {
            const active = activeCategory === cat.slug;
            return (
              <div className="col-md-6 col-xl-3" key={cat.id}>
                <button
                  type="button"
                  className={`category-tile w-100 text-start h-100 ${active ? 'is-active' : ''}`}
                  onClick={() => {
                    onSelectCategory(cat.slug);
                    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span className="category-label">{cat.label}</span>
                  <span className="category-hint">
                    {active ? 'Filter applied in shop' : 'Tap to filter products'}
                  </span>
                  <i className="bi bi-arrow-up-right category-arrow" aria-hidden />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
