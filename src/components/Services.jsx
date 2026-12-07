const SERVICES = [
  {
    number: "01",
    title: "Business planning",
    description: "Turn priorities into a clear action plan."
  },
  {
    number: "02",
    title: "Process review",
    description: "Find friction in everyday workflows."
  },
  {
    number: "03",
    title: "Growth readiness",
    description: "Prepare your team for the next step."
  }
];

export default function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="services-heading" className="section-title">
            How we can help
          </h2>
          <p className="section-intro">Focused support for your business.</p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <article key={service.number} className="service-card">
              <span className="service-number" aria-hidden="true">
                {service.number}
              </span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}