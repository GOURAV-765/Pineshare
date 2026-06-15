import { useEffect, useState } from 'react'
import { HashRouter, NavLink, Routes, Route, Link } from 'react-router-dom'
import logo from '../Assets/Pinesharelogo.png'
import { navItems } from './data'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const App = () => {
  const [showScroll, setShowScroll] = useState(false)
  const [menuActive, setMenuActive] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50)
      setShowScroll(window.scrollY > 320)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  const handleNavClick = () => {
    setMenuActive(false)
    window.scrollTo(0, 0)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <HashRouter>
      <div className="site-shell">
        {/* Professional Topbar */}
        <div className="topbar-wrapper">
          <div className="container topbar-container">
            <div className="topbar-left">
              <span className="topbar-item">
                Mining Consumables | Ground Support | OEM Solutions
              </span>
            </div>
            <div className="topbar-right">
              <span className="topbar-item">
                <span className="topbar-icon">📍</span> Jwaneng, Botswana
              </span>
              <span className="topbar-item">
                <span className="topbar-icon">📞</span> +267 75 665 268
              </span>
            </div>
          </div>
        </div>

        {/* Sticky Glassmorphism Header */}
        <header className={`header-sticky ${isScrolled ? 'header-scrolled' : ''}`}>
          <div className="container navbar-container">
            <Link to="/" className="brand" onClick={handleNavClick}>
              <img src={logo} alt="Pineshare Logo" />
            </Link>

            {/* Desktop and Mobile Menu links */}
            <ul className={`nav-menu ${menuActive ? 'active' : ''}`}>
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      isActive ? 'nav-link active-link' : 'nav-link'
                    }
                    onClick={handleNavClick}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="mobile-only" style={{ width: '100%' }}>
                <Link
                  to="/contact"
                  className="btn btn-primary"
                  style={{ width: '100%', textAlign: 'center', marginTop: '1.5rem' }}
                  onClick={handleNavClick}
                >
                  Request a Quote
                </Link>
              </li>
            </ul>

            {/* Navbar Actions (Quote button visible on desktop) */}
            <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link to="/contact" className="btn btn-primary btn-quote-nav" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }} onClick={handleNavClick}>
                Request a Quote
              </Link>
              
              {/* Hamburger Button */}
              <button
                className={`hamburger ${menuActive ? 'active' : ''}`}
                onClick={() => setMenuActive(!menuActive)}
                aria-label="Toggle navigation menu"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Premium Corporate Footer */}
        <footer className="footer-wrapper">
          <div className="container">
            <div className="footer-columns">
              <div className="footer-column">
                <div className="footer-logo">
                  <img src={logo} alt="Pineshare Logo" />
                </div>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6', marginTop: '0.5rem' }}>
                  Supplying high-quality mining consumables, ground support components, and logistics services. Engineered for underground safety and supply readiness.
                </p>
                <div style={{ marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-primary)', fontWeight: 'bold', display: 'block' }}>Member Of</span>
                  <a href="https://broadhorizongroup.co.bw/" target="_blank" rel="noreferrer" style={{ fontSize: '0.9rem', textDecoration: 'underline' }}>
                    Broad Horizon Group
                  </a>
                </div>
              </div>

              <div className="footer-column">
                <h3>Quick Links</h3>
                <ul className="footer-links">
                  {navItems.map((item) => (
                    <li key={item.path}>
                      <Link to={item.path} className="footer-link" onClick={() => window.scrollTo(0, 0)}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-column">
                <h3>Ground Support</h3>
                <ul className="footer-links">
                  <li><Link to="/products" className="footer-link" onClick={() => window.scrollTo(0, 0)}>Friction Bolts (Split Sets)</Link></li>
                  <li><Link to="/products" className="footer-link" onClick={() => window.scrollTo(0, 0)}>Resin & Cable Bolts</Link></li>
                  <li><Link to="/products" className="footer-link" onClick={() => window.scrollTo(0, 0)}>Galvanized Support Mesh</Link></li>
                  <li><Link to="/products" className="footer-link" onClick={() => window.scrollTo(0, 0)}>Duplex Bearing Plates</Link></li>
                  <li><Link to="/products" className="footer-link" onClick={() => window.scrollTo(0, 0)}>Mine Voltage Cables</Link></li>
                </ul>
              </div>

              <div className="footer-column">
                <h3>Contact Info</h3>
                <div className="footer-contact-info">
                  <div className="footer-contact-item">
                    <span className="footer-contact-icon">📍</span>
                    <p>Plot 9332, Teemane Way, CBD, Jwaneng, Botswana</p>
                  </div>
                  <div className="footer-contact-item">
                    <span className="footer-contact-icon">📞</span>
                    <p>+267 75 665 268 <br /> +267 588 7773</p>
                  </div>
                  <div className="footer-contact-item">
                    <span className="footer-contact-icon">✉️</span>
                    <p style={{ wordBreak: 'break-all' }}>omosebi@pinesharebots.com<br />bonolo.molefe@pinesharebots.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <p>© 2026 Pineshare. All rights reserved. Designed for mining safety & logistics excellence.</p>
              <div className="footer-bottom-links">
                <Link to="/about" className="footer-link" onClick={() => window.scrollTo(0, 0)}>About Group</Link>
                <Link to="/contact" className="footer-link" onClick={() => window.scrollTo(0, 0)}>Support Depot</Link>
              </div>
            </div>
          </div>
        </footer>

        {/* Scroll To Top Button */}
        {showScroll && (
          <button
            type="button"
            className="scroll-top-button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
          >
            ↑
          </button>
        )}
      </div>
    </HashRouter>
  )
}

export default App
