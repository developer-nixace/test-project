const REVIEWS = [
  {
    name: 'Priya Malhotra',
    city: 'Bengaluru',
    title: 'Finally ANC that survives the metro',
    body: 'Phantom ANC dulls the screech without making announcements sound underwater. Battery tracked true to the numbers on the box.',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    city: 'Pune',
    title: 'Gaming mode is legit',
    body: 'Combat Buds keep footsteps separated from the mix. Mic is clearer than my older headset for late-night ranked sessions.',
    rating: 5,
  },
  {
    name: 'Neha Aggarwal',
    city: 'Hyderabad',
    title: 'Neckband for 10-hour shifts',
    body: 'ArcFlex sits light on my collar and the magnets are satisfying after calls. Charging during lunch gives me another full day.',
    rating: 4,
  },
  {
    name: "Chris D'Souza",
    city: 'Mumbai',
    title: 'Premium finish, sensible price',
    body: 'Frost Buds Pro feel tighter in the ear than other stems I tried. Sound is warm, not muddy—great for indie playlists.',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-reviews">
      <div className="container">
        <div className="text-center mb-5 mx-auto" style={{ maxWidth: '640px' }}>
          <span className="section-kicker section-kicker-dark">Customer voices</span>
          <h2 className="display-5 fw-bold mt-2">Rated by listeners who live on the move</h2>
          <p className="text-muted mb-0">
            Every quote below comes from our static demo personas—written to mirror the feedback we
            hear from early preview listeners.
          </p>
        </div>
        <div className="row g-4">
          {REVIEWS.map((r) => (
            <div className="col-md-6" key={r.title}>
              <figure className="review-card h-100 mb-0">
                <p className="small text-uppercase fw-bold text-muted mb-2">{r.title}</p>
                <div className="stars mb-2" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i
                      key={i}
                      className={`bi ${i < r.rating ? 'bi-star-fill' : 'bi-star'}`}
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="blockquote mb-0">
                  <p className="fw-semibold mb-2">&ldquo;{r.body}&rdquo;</p>
                  <footer className="blockquote-footer mt-0">
                    {r.name}
                    <cite title={r.city} className="ms-1">
                      · {r.city}
                    </cite>
                  </footer>
                </blockquote>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
