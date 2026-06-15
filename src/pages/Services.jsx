import { services } from '../data'
import FadeUp from '../components/FadeUp'

// Map service titles to premium SVG icons
const getServiceIcon = (title) => {
  const t = title.toLowerCase()
  if (t.includes('cable') || t.includes('voltage')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="10" rx="2" ry="2"></rect>
        <line x1="22" y1="12" x2="18" y2="12"></line>
        <line x1="6" y1="12" x2="2" y2="12"></line>
        <line x1="10" y1="12" x2="14" y2="12"></line>
      </svg>
    )
  }
  if (t.includes('ground') || t.includes('support')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <path d="M8 11h8"></path>
        <path d="M12 7v8"></path>
      </svg>
    )
  }
  if (t.includes('logistics') || t.includes('transport')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13"></rect>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
        <circle cx="5.5" cy="18.5" r="2.5"></circle>
        <circle cx="18.5" cy="18.5" r="2.5"></circle>
      </svg>
    )
  }
  if (t.includes('piping') || t.includes('solutions')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 12h18"></path>
        <path d="M3 8h18"></path>
        <path d="M3 16h18"></path>
      </svg>
    )
  }
  if (t.includes('geotechnical') || t.includes('instrument')) {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    )
  }
  // Default icon
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
    </svg>
  )
}

const Services = () => {
  return (
    <div className="services-page-container">
      {/* Services Section */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-pill">Our Services</span>
              <h2>Logistics, Supply, and Ground Support Services</h2>
              <p>
                Pineshare delivers mining and civil infrastructure services built around dependable supply chains, advanced manufacturing support, and professional quality assurance.
              </p>
            </div>
          </FadeUp>

          <div className="service-grid">
            {services.map((service, index) => (
              <FadeUp key={index}>
                <article className="service-card" style={{ height: '100%' }}>
                  <div className="service-card-icon">
                    {getServiceIcon(service.title)}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Commitment Banner */}
      <section className="section-padding section-bg-slate">
        <div className="container">
          <FadeUp>
            <div className="value-banner">
              <span className="section-pill">Our Commitment</span>
              <h2>Exceeding Mining & Engineering Standards</h2>
              <p>
                From custom local steel fabrication in Jwaneng to temperature-monitored warehouse storage for chemical resin capsules, our operational protocols are designed to ensure safety, reliability, and regulatory compliance at every stage of the supply chain.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}

export default Services
