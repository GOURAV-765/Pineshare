import { services } from '../data'

const Services = () => {
  return (
    <div className="page-content">
      <section className="section-card services-page">
        <div className="section-intro">
          <span className="section-pill">Services</span>
          <h2>Logistics, supply and ground support services.</h2>
          <p>
            Pineshare delivers mining and civil infrastructure services built around dependable supply, manufacturing
            support, and quality assurance.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={index}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Services
