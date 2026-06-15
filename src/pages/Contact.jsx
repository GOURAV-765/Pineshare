import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import BonoloImage from '../../Assets/Bonolo.png'
import OokeditseImage from '../../Assets/Ookeditse.png'
import FadeUp from '../components/FadeUp'

const Contact = () => {
  const location = useLocation()
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    productInterest: '',
    message: ''
  })
  
  const [submitted, setSubmitted] = useState(false)
  const [submittedData, setSubmittedData] = useState({ email: '', phone: '' })

  // Pre-fill product interest if navigated from a product card
  useEffect(() => {
    if (location.state?.productInterest) {
      setFormData((prev) => ({
        ...prev,
        productInterest: location.state.productInterest
      }))
    }
  }, [location.state])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate API submission
    setSubmittedData({
      email: formData.email,
      phone: formData.phone
    })
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      productInterest: '',
      message: ''
    })
  }

  return (
    <div className="contact-page-container">
      {/* Contact Header */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-pill">Contact Us</span>
              <h2>Get in Touch with Pineshare</h2>
              <p>
                Need a quote, delivery schedule, or custom product recommendation? Our team is ready to support your mining and infrastructure supply needs.
              </p>
            </div>
          </FadeUp>

          {/* Quick Contact Cards */}
          <div className="contact-details-grid">
            <FadeUp>
              <div className="contact-detail-card" style={{ height: '100%' }}>
                <span className="contact-detail-icon">✉️</span>
                <h3>Email</h3>
                <p>omosebi@pinesharebots.com</p>
                <p>bonolo.molefe@pinesharebots.com</p>
              </div>
            </FadeUp>
            
            <FadeUp>
              <div className="contact-detail-card" style={{ height: '100%' }}>
                <span className="contact-detail-icon">📞</span>
                <h3>Phone</h3>
                <p>+267 75 665 268</p>
                <p>+267 588 7773</p>
              </div>
            </FadeUp>

            <FadeUp>
              <div className="contact-detail-card" style={{ height: '100%' }}>
                <span className="contact-detail-icon">📍</span>
                <h3>Location</h3>
                <p>Plot 9332, Teemane Way, CBD, Jwaneng, Botswana</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Split Contact Form & Map/Info section */}
      <section className="section-padding section-bg-slate">
        <div className="container">
          <div className="contact-grid-split">
            {/* Form Column */}
            <FadeUp>
              <div className="contact-form-wrapper">
                <h3>Request a Quote or Consultation</h3>
                <p>Submit your requirements, and our engineering and customer relationship leads will follow up within 24 hours.</p>
                
                {submitted ? (
                  <div className="form-success-banner">
                    <h4>Request Submitted Successfully!</h4>
                    <p>Thank you for contacting Pineshare. Your quote request has been received! A confirmation copy of the quote details has been sent to both your email (<strong>{submittedData.email}</strong>) and mobile number (<strong>{submittedData.phone}</strong>).</p>
                    <button 
                      type="button" 
                      className="btn btn-primary" 
                      style={{ marginTop: '1rem', width: 'fit-content' }}
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-group-row">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Full Name *</label>
                        <input 
                          type="text" 
                          id="name" 
                          name="name" 
                          value={formData.name}
                          onChange={handleChange}
                          className="form-control" 
                          required 
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="company" className="form-label">Company Name</label>
                        <input 
                          type="text" 
                          id="company" 
                          name="company" 
                          value={formData.company}
                          onChange={handleChange}
                          className="form-control" 
                          placeholder="Mining Corp Ltd"
                        />
                      </div>
                    </div>

                    <div className="form-group-row">
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">Work Email *</label>
                        <input 
                          type="email" 
                          id="email" 
                          name="email" 
                          value={formData.email}
                          onChange={handleChange}
                          className="form-control" 
                          required 
                          placeholder="j.doe@company.com"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone" className="form-label">Phone / Mobile Number *</label>
                        <input 
                          type="tel" 
                          id="phone" 
                          name="phone" 
                          value={formData.phone}
                          onChange={handleChange}
                          className="form-control" 
                          required 
                          placeholder="+267 75 665 268"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="productInterest" className="form-label">Product / Service Interest</label>
                      <input 
                        type="text" 
                        id="productInterest" 
                        name="productInterest" 
                        value={formData.productInterest}
                        onChange={handleChange}
                        className="form-control" 
                        placeholder="e.g. Resin Bolts, Support Mesh"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Message / Requirements Details *</label>
                      <textarea 
                        id="message" 
                        name="message" 
                        value={formData.message}
                        onChange={handleChange}
                        rows="5" 
                        className="form-control" 
                        required 
                        placeholder="Please details quantity, dimensions, delivery location, or custom specifications..."
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      Submit Request
                    </button>
                  </form>
                )}
              </div>
            </FadeUp>

            {/* Logistics & Depot Details Column */}
            <FadeUp>
              <div>
                <span className="section-pill">Depot Logistics</span>
                <h2 style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>Site Readiness & Depots</h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                  With dedicated supply readiness depots in Jwaneng, Gaborone, Letlhakane, and Maun, Pineshare offers field-ready delivery coordinates designed to minimize mine downtime.
                </p>
                
                <div style={{ padding: '2rem', backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--border-radius-lg)', marginTop: '2rem' }}>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>Jwaneng Central Depot</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>
                    Our primary manufacturing facility and warehouse. Coordinate directly with our logistics team for custom collections.
                  </p>
                  <div style={{ marginTop: '1rem', borderTop: '1px solid var(--color-border)', paddingTop: '1rem', fontSize: '0.9rem' }}>
                    <strong>Hours:</strong> Mon - Fri, 07:30 - 17:00
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Team Coordinates */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <FadeUp>
            <div className="section-header">
              <span className="section-pill">Our Team</span>
              <h2>Contact Our Team Directly</h2>
              <p>Speak directly with the specialists who manage customer relationships, logistics operations, and supply coordination.</p>
            </div>
          </FadeUp>

          <div className="contact-team-grid">
            <FadeUp>
              <article className="team-card">
                <div className="team-image-wrapper">
                  <img src={BonoloImage} alt="Bonolo Molefe" />
                </div>
                <div className="team-content">
                  <h3>Bonolo Molefe</h3>
                  <span className="team-role">Customer Relations Lead</span>
                  <p className="team-bio">
                    Get in touch with Bonolo for official quotes, supply chain scheduling, billing questions, and procurement setups.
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

            <FadeUp>
              <article className="team-card">
                <div className="team-image-wrapper">
                  <img src={OokeditseImage} alt="Ookeditse" />
                </div>
                <div className="team-content">
                  <h3>Ookeditse</h3>
                  <span className="team-role">Logistics Coordination</span>
                  <p className="team-bio">
                    Coordinate directly with Ookeditse for delivery updates, dispatch times, freight details, and depot collections.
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
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
