export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">BUSINESS SUPPORT</p>
          <h1 id="hero-heading" className="hero-title">
            Clarity for your next business step.
          </h1>
          <p className="hero-description">
            Practical guidance for small teams ready to plan, improve and grow.
          </p>
          <a href="#registration" className="btn btn-primary hero-cta">
            Register your interest
          </a>
        </div>

        <div className="hero-visual">
          <img
            src="/assets/planning.svg"
            alt="Business planning chart and checklist illustration"
            width="520"
            height="360"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}