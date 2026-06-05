import BonoloImage from '../../Assets/Bonolo.png'
import OokeditseImage from '../../Assets/Ookeditse.png'

const Contact = () => {
  return (
    <div className="page-content">
      <section className="section-card contact-page">
        <div className="section-intro">
          <span className="section-pill">Contact</span>
          <h2>Get in touch with Pineshare</h2>
          <p>
            Need a quote, delivery schedule, or product recommendation? Our team is ready to support your mining and
            infrastructure supply needs.
          </p>
        </div>

        <div className="contact-details-grid">
          <article>
            <h3>Email</h3>
            <p>omosebi@pinesharebots.com</p>
            <p>bonolo.molefe@pinesharebots.com</p>
          </article>
          <article>
            <h3>Phone</h3>
            <p>+267 75 665 268</p>
            <p>+267 588 7773</p>
          </article>
          <article>
            <h3>Location</h3>
            <p>Plot 9332, Teemane Way, CBD, Jwaneng, Botswana</p>
          </article>
        </div>

        <div className="section-intro" style={{ marginTop: '2rem' }}>
          <h2>Contact our team</h2>
          <p>Speak directly with the people who manage customer service and logistics operations.</p>
        </div>

        <div className="contact-team-grid">
          <article className="contact-card">
            <img src={BonoloImage} alt="Bonolo Molefe" />
            <div>
              <h3>Bonolo Molefe</h3>
              <p>Customer Relations Lead</p>
              <p>bonolo.molefe@pinesharebots.com</p>
              <p>+267 588 7773</p>
            </div>
          </article>

          <article className="contact-card">
            <img src={OokeditseImage} alt="Ookeditse" />
            <div>
              <h3>Ookeditse</h3>
              <p>Logistics Coordination</p>
              <p>omosebi@pinesharebots.com</p>
              <p>+267 75 665 268</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Contact
