import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import FadeUp from '../components/FadeUp'
import heroBackground from '../../Assets/Pinesharelogistic.jpeg'
import containerImage from '../../Assets/PineshareContainer.png'
import forkliftImage from '../../Assets/PineshareForklifter.png'
import BonoloImage from '../../Assets/Bonolo.png'
import sebianImage from '../../Assets/workdre.jpg'
import summitImage from '../../Assets/PineshareWorkshopguys.png'

// Animated Counter Component
const AnimatedCounter = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const countRef = useRef(null)

  useEffect(() => {
    let start = 0
    const end = parseInt(target)
    if (isNaN(end)) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const startTime = performance.now()

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            // Ease out quad
            const easeProgress = progress * (2 - progress)
            const currentCount = Math.floor(easeProgress * end)
            setCount(currentCount)

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(end)
            }
          }

          requestAnimationFrame(animate)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (countRef.current) {
      observer.observe(countRef.current)
    }

    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={countRef}>{count}{suffix}</span>
}

// FadeUp component is imported from components/FadeUp

const Home = () => {
  return (
    <div className="home-page-container">
      {/* Full-Screen Hero Section with Mining Operations Overlay */}
      <section 
        className="hero-wrapper" 
        style={{ 
          backgroundImage: `url(${heroBackground})`,
          minHeight: '90vh'
        }}
      >
        <div className="hero-overlay" style={{ background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.7) 100%)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div className="hero-content">
            <span className="eyebrow" style={{ color: 'var(--color-primary)', fontWeight: '700', letterSpacing: '0.2em' }}>
              SAFETY · INTEGRITY · SUPPLY EXCELLENCE
            </span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.2rem)', lineHeight: '1.1', fontWeight: '800' }}>
              Reliable Mining Consumables & Ground Support Solutions
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#CBD5E1', maxWidth: '700px', marginBottom: '2.5rem' }}>
              Pineshare manufactures and supplies custom ground support systems and high-quality mining consumables. We combine deep technical knowledge with local capacity to keep operations safe and running.
            </p>
            <div className="hero-buttons" style={{ gap: '1.25rem' }}>
              <Link to="/products" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                Explore Products
              </Link>
              <Link to="/contact" className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="section-padding section-bg-slate" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="stats-section-grid">
            <div className="stats-section-card">
              <h2 className="stats-section-number">
                <AnimatedCounter target="12" suffix="+" />
              </h2>
              <p className="stats-section-label">
                Years Experience
              </p>
            </div>
            
            <div className="stats-section-card">
              <h2 className="stats-section-number">
                <AnimatedCounter target="180" suffix="+" />
              </h2>
              <p className="stats-section-label">
                Projects Completed
              </p>
            </div>

            <div className="stats-section-card">
              <h2 className="stats-section-number">
                <AnimatedCounter target="95" suffix="+" />
              </h2>
              <p className="stats-section-label">
                Clients Served
              </p>
            </div>

            <div className="stats-section-card">
              <h2 className="stats-section-number">
                <AnimatedCounter target="100" suffix="%" />
              </h2>
              <p className="stats-section-label">
                Safety Rating
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section with Modern Refined Cards */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <FadeUp>
            <div className="section-header center">
              <span className="section-pill">Our Capabilities</span>
              <h2>Professional Engineering & Mining Services</h2>
              <p>
                From custom-engineered ground reinforcement to complete cable logistics, we support safety and uptime on every site.
              </p>
            </div>
          </FadeUp>
          
          <div className="service-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            <FadeUp>
              <article className="service-card" style={{ minHeight: '320px' }}>
                <div className="service-card-icon">🏗️</div>
                <h3>Ground Support</h3>
                <p>Local fabrication of split sets, non-corrosive mesh, bearing plates, and structural anchors tailored to geological profiles.</p>
              </article>
            </FadeUp>

            <FadeUp>
              <article className="service-card" style={{ minHeight: '320px' }}>
                <div className="service-card-icon">⚡</div>
                <h3>Mining Consumables</h3>
                <p>High-voltage rubber mine cabling, resin capsules, anchoring grout, and custom service hangers ready for dispatch.</p>
              </article>
            </FadeUp>

            <FadeUp>
              <article className="service-card" style={{ minHeight: '320px' }}>
                <div className="service-card-icon">⚙️</div>
                <h3>Engineering Solutions</h3>
                <p>Proactive operator safety programs, site structural planning, and customized OEM component design.</p>
              </article>
            </FadeUp>

            <FadeUp>
              <article className="service-card" style={{ minHeight: '320px' }}>
                <div className="service-card-icon">🛠️</div>
                <h3>Technical Support</h3>
                <p>On-site equipment testing, geological instrument installations (piezometers), and dedicated logistics managers.</p>
              </article>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* The Stakes Section (Why Choose Us) */}
      <section className="section-padding section-bg-slate">
        <div className="container">
          <FadeUp>
            <div className="section-header center">
              <span className="section-pill">The Stakes</span>
              <h2>Mitigating Operational Hazards</h2>
              <p>
                At Pineshare, we solve key supply chain challenges to keep crew members safe and mine production moving forward.
              </p>
            </div>
          </FadeUp>
          
          <div className="stake-grid">
            <FadeUp>
              <article className="stake-card">
                <span className="stake-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </span>
                <h3>Reduce Downtime</h3>
                <p>Custom ground support and local delivery mean faster turnarounds and fewer site delays.</p>
              </article>
            </FadeUp>

            <FadeUp>
              <article className="stake-card">
                <span className="stake-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </span>
                <h3>Lower Procurement Costs</h3>
                <p>Local manufacturing reduces total supply chain cost and gives you greater control over pricing and timing.</p>
              </article>
            </FadeUp>

            <FadeUp>
              <article className="stake-card">
                <span className="stake-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </span>
                <h3>Improve Safety</h3>
                <p>Our solutions are built to meet rigorous mining conditions and improve safety for operations and crews underground.</p>
              </article>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* The Guide / Team Section */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-pill">The Guide</span>
              <h2>Meet Sebian and Bonolo</h2>
              <p>
                Our team brings practical manufacturing, product, and logistics guidance to every project. Speak with our experts from quote to delivery.
              </p>
            </div>
          </FadeUp>

          <div className="contact-team-grid">
            <FadeUp>
              <article className="team-card">
                <div className="team-image-wrapper">
                  <img src={sebianImage} alt="Sebian" />
                </div>
                <div className="team-content">
                  <h3>Sebian</h3>
                  <span className="team-role">Manufacturing & Customer Success Lead</span>
                  <p className="team-bio">
                    Reach out to Sebian for local manufacturing solutions, project advice, custom ground support specs, and technical product advice.
                  </p>
                  <div className="team-contact-info">
                    <div className="team-contact-item">
                      <span className="team-contact-icon">✉️</span>
                      <span>omosebi@pinesharebots.com</span>
                    </div>
                    <div className="team-contact-item">
                      <span className="team-contact-icon">📞</span>
                      <span>+267 75 665 268</span>
                    </div>
                  </div>
                </div>
              </article>
            </FadeUp>

            <FadeUp>
              <article className="team-card">
                <div className="team-image-wrapper">
                  <img src={BonoloImage} alt="Bonolo Molefe" />
                </div>
                <div className="team-content">
                  <h3>Bonolo</h3>
                  <span className="team-role">Customer Relations Lead</span>
                  <p className="team-bio">
                    Bonolo will guide you through quotes, logistics coordination, procurement planning, and scheduling ground support deliveries.
                  </p>
                  <div className="team-contact-info">
                    <div className="team-contact-item">
                      <span className="team-contact-icon">✉️</span>
                      <span>bonolo.molefe@pinesharebots.com</span>
                    </div>
                    <div className="team-contact-item">
                      <span className="team-contact-icon">📞</span>
                      <span>+267 588 7773</span>
                    </div>
                  </div>
                </div>
              </article>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding section-bg-slate">
        <div className="container">
          <FadeUp>
            <div className="section-header center">
              <span className="section-pill">Video</span>
              <h2>Local Manufacturing Leadership</h2>
              <p>
                Discover how Pineshare is building local manufacturing capacity, strengthening supply chain resilience, and supporting safer, more efficient mining operations.
              </p>
            </div>
          </FadeUp>

          <FadeUp>
            <div className="video-preview-wrapper">
              <img src={summitImage} alt="Sebian at Local Manufacturing Summit" className="video-image" />
              <div className="video-overlay-banner">
                <div className="video-play-btn">
                  <span className="video-play-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </span>
                </div>
                <h3>Local Manufacturing Summit</h3>
                <p>Sebian’s presentation detailing Pineshare's local capacity building and supply excellence.</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Operations Fleet Section */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <div className="fleet-card">
            <FadeUp>
              <div>
                <span className="section-pill">Operations</span>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.25rem' }}>Fleet-Enabled Supply Movement</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                  We move materials with purpose-built containers, heavy lift assets, and site-ready logistics that reduce downtime, secure your cargo, and keep mine sites pre-stocked.
                </p>
                <Link to="/services" className="btn btn-primary">View Logistics Services</Link>
              </div>
            </FadeUp>
            
            <div className="fleet-media-grid">
              <FadeUp>
                <article className="fleet-media">
                  <img src={containerImage} alt="Container logistics" />
                  <h3>Container Logistics</h3>
                  <p>Secure storage and transit for sensitive mining consumables and ground support components.</p>
                </article>
              </FadeUp>
              <FadeUp>
                <article className="fleet-media">
                  <img src={forkliftImage} alt="Forklift operations" />
                  <h3>Site Material Handling</h3>
                  <p>Heavy load handling and material movement optimized for quick depot-to-site delivery.</p>
                </article>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
