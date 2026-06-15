import operationsImage from '../../Assets/workdre.jpg'
import FadeUp from '../components/FadeUp'

const About = () => {
  return (
    <div className="about-page-container">
      {/* Overview Hero Section */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <div className="about-hero">
            <FadeUp>
              <div>
                <span className="section-pill">Company Overview</span>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>
                  Suppliers, Manufacturers, and Logistics Partners for Mining Support.
                </h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                  Pineshare supplies high-quality mining consumables, service hangers, and ground support equipment. We combine local manufacturing with international standards and logistics expertise to keep underground operations moving safely and efficiently.
                </p>
              </div>
            </FadeUp>
            <FadeUp>
              <div className="about-hero-media">
                <img src={operationsImage} alt="Pineshare operations" style={{ width: '100%' }} />
              </div>
            </FadeUp>
          </div>

          <FadeUp>
            <div className="about-badges">
              <article>
                <h3>Regional Depots</h3>
                <p>Depots strategically located in Gaborone, Letlhakane, Maun, and Jwaneng to minimize supply lead times.</p>
              </article>
              <article>
                <h3>Ground Support</h3>
                <p>High-grade split sets, bearing plates, resin capsules, and support mesh engineered for reliable underground reinforcement.</p>
              </article>
              <article>
                <h3>Quality & Handling</h3>
                <p>Rigorous storage, inspection, and transport practices protect chemical resin and sensitive materials from degradation.</p>
              </article>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Core Foundation: Purpose, Mission, Vision, Values */}
      <section className="section-padding section-bg-slate">
        <div className="container">
          <FadeUp>
            <div className="section-header center">
              <span className="section-pill">Core Identity</span>
              <h2>Our Foundation & Strategic Values</h2>
              <p>Guided by client success, operations resilience, and relentless quality engineering.</p>
            </div>
          </FadeUp>

          <div className="about-page-grid">
            <FadeUp>
              <article style={{ height: '100%' }}>
                <h3>Purpose</h3>
                <p style={{ marginTop: '1rem' }}>
                  We exist to successfully guide each customer to their best performance, empowering teams with delivery and reliability so their vision becomes reality.
                </p>
              </article>
            </FadeUp>

            <FadeUp>
              <article style={{ height: '100%' }}>
                <h3>Mission</h3>
                <ul className="feature-list" style={{ marginTop: '1rem' }}>
                  <li><strong>Selflessness:</strong> Driven entirely by the client’s operational needs.</li>
                  <li><strong>Tenacity:</strong> Persistent service and problem-solving until the customer is served.</li>
                  <li><strong>Grinding:</strong> Relentless attention to quality detail to protect crews and machinery.</li>
                  <li><strong>Teamwork:</strong> Unified, collaborative support for the client’s vision.</li>
                  <li><strong>Loyalty:</strong> A steadfast, reliable partner through every stage of development.</li>
                </ul>
              </article>
            </FadeUp>

            <FadeUp>
              <article style={{ height: '100%' }}>
                <h3>Values</h3>
                <p style={{ marginTop: '1rem' }}>
                  We believe the best client experiences stem from investing in our people and delivering consistent, dependable service to every customer. Safety, trust, and integrity guide our operational decisions.
                </p>
              </article>
            </FadeUp>

            <FadeUp>
              <article style={{ height: '100%' }}>
                <h3>Vision</h3>
                <p style={{ marginTop: '1rem' }}>
                  Flexible supply pipelines, faster regional lead times, stronger OEM relationships, and local manufacturing growth are our strategic priorities as we position Pineshare as an industry leader.
                </p>
              </article>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Our Differential Edge */}
      <section className="section-padding section-bg-dark">
        <div className="container" style={{ maxWidth: '800px' }}>
          <FadeUp>
            <div className="section-header center">
              <span className="section-pill">Our Edge</span>
              <h2>Our Differential Advantage</h2>
              <p>Why major mining operations and industrial clients choose Pineshare.</p>
            </div>
          </FadeUp>

          <FadeUp>
            <div style={{ backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--border-radius-lg)', padding: '3rem' }}>
              <ul className="feature-list" style={{ fontSize: '1.05rem', gap: '1.25rem' }}>
                <li>
                  <strong>Strong partnerships with reputable OEMs:</strong> Ensuring direct access to high-quality products and genuine support.
                </li>
                <li>
                  <strong>Technical product knowledge:</strong> In-depth expertise across product specifications and field engineering performance.
                </li>
                <li>
                  <strong>Quality assurance practices:</strong> Strict QA protocols governing warehousing, transport, and site delivery.
                </li>
                <li>
                  <strong>Dependable warehousing & logistics:</strong> Depots stocked with local inventory to satisfy demanding lead times.
                </li>
                <li>
                  <strong>Careful handling of sensitive materials:</strong> Temperature and environment controlled handling of resin capsules and chemicals.
                </li>
              </ul>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}

export default About
