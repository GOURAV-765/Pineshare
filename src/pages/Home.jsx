import { Link } from 'react-router-dom'
import { services, products } from '../data'
import heroBackground from '../../Assets/Pinesharelogistic.jpeg'
import containerImage from '../../Assets/PineshareContainer.png'
import forkliftImage from '../../Assets/PineshareForklifter.png'
import BonoloImage from '../../Assets/Bonolo.png'
import sebianImage from '../../Assets/workdre.jpg'
import summitImage from '../../Assets/PineshareWorkshopguys.png'

const badgeItems = [
  { label: 'Regional depots', value: 'Gaborone, Jwaneng, Maun, Letlhakane' },
  { label: 'Supply readiness', value: 'Pre-stocked consumables & support parts' },
  { label: 'Field support', value: 'Ground support and mounting systems' }
]

const Home = () => {
  return (
    <div className="page-content">
      <section className="hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(6, 11, 22, 0.45), rgba(6, 11, 22, 0.88)), url(${heroBackground})` }}>
        <div className="hero-copy">
          <p className="eyebrow">Ground support manufactured to your specifications</p>
          <h1>Pineshare is a manufacturer of ground support equipment tailored to customers specifications</h1>
          <p>
            Pineshare is a dynamically growing company which started its operations as suppliers of high-quality mining
            consumables and underground mining equipment. With its strong foundation in supporting mining operations,
            Pineshare is transitioning into manufacturing of ground support solutions, positioning itself as a key player
            in the mining supply value chain. We combine deep mining knowledge with international standards offering
            customized manufacturing for mining operations of all sizes.
          </p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">Discover our story</Link>
            <Link to="/contact" className="btn btn-secondary">Request a quote</Link>
          </div>
          <div className="hero-stat-grid">
            {badgeItems.map((item, index) => (
              <div key={index} className="hero-stat-card">
                <div>
                  <p className="hero-stat-label">{item.label}</p>
                  <p>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-card stake-card">
        <div className="section-header">
          <span className="section-pill">The stakes</span>
          <h2>What we are saving customers from</h2>
          <p>
            At Pineshare we help you reduce downtime, lower procurement costs, improve underground safety through locally
            manufactured equipment.
          </p>
        </div>
        <div className="stake-grid">
          <article>
            <h3>Reduce downtime</h3>
            <p>Custom ground support and local delivery mean faster turnarounds and fewer site delays.</p>
          </article>
          <article>
            <h3>Lower procurement costs</h3>
            <p>Local manufacturing reduces total supply chain cost and gives you greater control over pricing and timing.</p>
          </article>
          <article>
            <h3>Improve underground safety</h3>
            <p>Our solutions are built to meet mining conditions and improve safety for operations and crews underground.</p>
          </article>
        </div>
      </section>

      <section className="section-card value-card">
        <div className="section-header">
          <span className="section-pill">Value proposition</span>
          <h2>Operator and maintenance programs that help mines avoid unexpected failures</h2>
          <p>
            At Pineshare we offer operator and maintenance programs that help mines avoid unexpected failures and extend
            equipment life through proactive support.
          </p>
        </div>
      </section>

      <section className="section-card guide-card">
        <div className="section-header">
          <span className="section-pill">The guide</span>
          <h2>Meet Sebian and Bonolo, Pineshare representatives ready to solve your problems</h2>
          <p>
            Our team brings practical manufacturing, product, and logistics guidance to every project. Speak with our
            experts from quote to delivery.
          </p>
        </div>

        <div className="contact-team-grid">
          <article className="contact-card">
            <img src={sebianImage} alt="Sebian" />
            <div>
              <h3>Sebian</h3>
              <p>Manufacturing & customer success lead</p>
              <p>Reach out to Sebian for local manufacturing solutions, project advice and technical support.</p>
              <p><strong>Email:</strong> omosebi@pinesharebots.com</p>
              <p><strong>Phone:</strong> +267 75 665 268</p>
            </div>
          </article>

          <article className="contact-card">
            <img src={BonoloImage} alt="Bonolo Molefe" />
            <div>
              <h3>Bonolo</h3>
              <p>Customer relations lead</p>
              <p>Bonolo will guide you through quotes, procurement planning, and ground support delivery.</p>
              <p><strong>Email:</strong> bonolo.molefe@pinesharebots.com</p>
              <p><strong>Phone:</strong> +267 588 7773</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section-card video-card">
        <div className="section-header">
          <span className="section-pill">Video</span>
          <h2>Sebian at the Local Manufacturing Summit</h2>
          <p>
            Discover how Pineshare is building local manufacturing capacity and supporting safer, more efficient mining
            operations.
          </p>
        </div>

        <div className="video-preview">
          <img src={summitImage} alt="Sebian at Local Manufacturing Summit" />
          <div className="video-overlay">
            <p>Sebian’s presentation at the Local Manufacturing Summit</p>
          </div>
        </div>
      </section>

      <section className="section-card fleet-card">
        <div>
          <span className="section-pill">Operations</span>
          <h2>Fleet-enabled supply movement</h2>
          <p>
            We move materials with purpose-built containers, heavy lift assets, and site-ready logistics that reduce downtime and keep cargo secure.
          </p>
        </div>
        <div className="fleet-media-grid">
          <article className="fleet-media">
            <img src={containerImage} alt="Container logistics" />
            <h3>Container logistics</h3>
            <p>Secure storage and transit for mining consumables and ground support parts.</p>
          </article>
          <article className="fleet-media">
            <img src={forkliftImage} alt="Forklift operations" />
            <h3>Site handling</h3>
            <p>Load handling and material movement optimized for depot-to-site delivery.</p>
          </article>
        </div>
      </section>

    </div>
  )
}

export default Home
