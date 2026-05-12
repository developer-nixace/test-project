const FEATURES = [
  {
    icon: 'bi-lightning-charge-fill',
    title: 'Rapid fast charging',
    text: 'Selected VoltSound cases deliver hours of playback from a short USB-C top-up—ideal before commutes.',
  },
  {
    icon: 'bi-battery-charging',
    title: 'Long battery stamina',
    text: 'Efficient chipsets stretch playback across buds and cases, with clear on-device battery cues.',
  },
  {
    icon: 'bi-soundwave',
    title: 'Adaptive noise cancellation',
    text: 'Hybrid ANC models sense ambient noise and tune suppression while keeping voices natural.',
  },
  {
    icon: 'bi-shield-check',
    title: 'Two-year peace of mind',
    text: 'Flagship lines include a limited warranty against manufacturing defects with fast swap support.',
  },
];

export default function Features() {
  return (
    <section id="features" className="section-padding section-dark">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <span className="section-kicker">Why VoltSound</span>
            <h2 className="display-5 fw-bold text-white mt-2">
              Engineered details you can feel in the first beat.
            </h2>
            <p className="text-white-50 mt-3 mb-0">
              Every driver placement, vent, and microphone angle is tuned for clarity, comfort, and
              durability—whether you are closing deals on a call or closing your rings at the track.
            </p>
          </div>
          <div className="col-lg-7">
            <div className="row g-3">
              {FEATURES.map((f) => (
                <div className="col-md-6" key={f.title}>
                  <div className="feature-card feature-card-dark h-100">
                    <i className={`bi ${f.icon}`} aria-hidden />
                    <h3 className="h5 fw-bold feature-card-title">{f.title}</h3>
                    <p className="feature-card-text mb-0">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
