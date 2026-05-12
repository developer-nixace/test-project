const FAQS = [
  {
    q: 'Is this storefront connected to a real warehouse?',
    a: 'No. VoltSound on this page is a fully static demo: no inventory sync, payments, or order APIs are wired up. It is ideal for presentations, pitch decks, and design sign-off.',
  },
  {
    q: 'How do warranties work here?',
    a: 'Warranty copy describes the experience a production site might offer. For this build, nothing is sold or shipped—use the text as a template for your legal and support teams.',
  },
  {
    q: 'Can I save my cart after refreshing?',
    a: 'Yes. Cart lines persist in your browser via localStorage so you can refresh, navigate away, and return on the same device.',
  },
  {
    q: 'Do you support mono listening on single buds?',
    a: 'Several models list mono mode in their specs. On a live commerce stack you would gate that detail per SKU—in this demo all spec bullets are illustrative.',
  },
  {
    q: 'What about firmware updates?',
    a: 'Flagship models mention companion app readiness. A finished brand would link out to mobile apps; this static build keeps the experience lightweight and offline-friendly.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-faq">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8">
            <div className="text-center mb-5">
              <span className="section-kicker section-kicker-dark">FAQ</span>
              <h2 className="display-5 fw-bold mt-2">Answers before you tap checkout</h2>
            </div>
            <div className="accordion accordion-flush faq-accordion" id="faqAccordion">
              {FAQS.map((item, index) => {
                const id = `faq-${index}`;
                return (
                  <div className="accordion-item" key={item.q}>
                    <h3 className="accordion-header" id={`${id}-head`}>
                      <button
                        className={`accordion-button ${index === 0 ? '' : 'collapsed'}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${id}-body`}
                        aria-expanded={index === 0}
                        aria-controls={`${id}-body`}
                      >
                        {item.q}
                      </button>
                    </h3>
                    <div
                      id={`${id}-body`}
                      className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                      aria-labelledby={`${id}-head`}
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body text-muted">{item.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
