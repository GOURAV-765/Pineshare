import operationsImage from '../../Assets/workdre.jpg'

const About = () => {
  return (
    <div className="page-content">
      <section className="section-card about-page">
        <div className="about-hero">
          <div>
            <span className="section-pill">Company overview</span>
            <h2>Suppliers, manufacturers and logistics partners for mining support.</h2>
            <p>
              Pineshare supplies high-quality mining consumables, service hangers, and ground support equipment. We
              combine local manufacturing with international standards and logistics expertise to keep underground
              operations moving.
            </p>
          </div>
          <div className="about-hero-media">
            <img src={operationsImage} alt="Pineshare operations" />
          </div>
          <div className="about-badges">
            <article>
              <h3>Regional depots</h3>
              <p>Gaborone, Letlhakane, Maun and Jwaneng.</p>
            </article>
            <article>
              <h3>Ground support</h3>
              <p>Split sets, bearing plates, resin capsules and mesh for reliable underground performance.</p>
            </article>
            <article>
              <h3>Quality & handling</h3>
              <p>Storage, transport and inspection practices protect sensitive mining materials.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-card about-page-grid">
        <article>
          <h3>Purpose</h3>
          <p>
            We exist to successfully guide each customer to their best performance, empowering teams with delivery and
            reliability so their vision becomes reality.
          </p>
        </article>
        <article>
          <h3>Mission</h3>
          <ul className="feature-list">
            <li>Selflessness: Driven by the client’s needs.</li>
            <li>Tenacity: Persistent service until the customer is served.</li>
            <li>Grinding: Relentless quality to protect operations.</li>
            <li>Teamwork: Unified support for the client’s vision.</li>
            <li>Loyalty: A steadfast partner through every stage of growth.</li>
          </ul>
        </article>
        <article>
          <h3>Values</h3>
          <p>
            We believe the best experiences stem from investing in our people and delivering consistent, dependable
            service to every customer.
          </p>
        </article>
        <article>
          <h3>Vision</h3>
          <p>
            Flexible supply, faster lead times, stronger OEM relationships and local manufacturing growth are our
            strategic priorities.
          </p>
        </article>
      </section>

      <section className="section-card about-page">
        <h3>Our Differential Edge</h3>
        <ul className="feature-list">
          <li>Strong partnerships with reputable OEMs.</li>
          <li>Technical knowledge across product specification and performance.</li>
          <li>Quality assurance in storage, transport, and delivery.</li>
          <li>Dependable warehousing and logistics to meet lead times.</li>
          <li>Careful handling of sensitive materials to preserve integrity.</li>
        </ul>
      </section>
    </div>
  )
}

export default About
