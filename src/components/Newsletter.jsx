import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail('');
  };

  return (
    <section id="newsletter" className="section-padding newsletter-section text-white">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <span className="eyebrow">Stay ahead</span>
            <h2 className="display-6 fw-bold mt-2 mb-3">Join the VoltSound drop list</h2>
            <p className="text-white-50 mb-0">
              Be first to hear about limited colorways, bundle codes, and firmware-ready launches. No
              spam—just sharp updates you can skim in one scroll.
            </p>
          </div>
          <div className="col-lg-6">
            {sent ? (
              <div className="alert alert-success border-0 shadow-sm mb-0" role="status">
                Thanks—you are on the list. Remember: this demo does not send real emails yet.
              </div>
            ) : (
              <form className="newsletter-form d-flex flex-column flex-sm-row gap-2" onSubmit={submit}>
                <label htmlFor="newsletterEmail" className="visually-hidden">
                  Email address
                </label>
                <input
                  id="newsletterEmail"
                  type="email"
                  className="form-control form-control-lg border-0 rounded-pill px-4 flex-grow-1"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-light btn-lg rounded-pill px-4 fw-semibold">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
