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

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 320)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <HashRouter>
      <div className="site-shell">
        <header className="topbar">
          <div className="topbar-left">
            <span>Mining Consumables | Ground Support | OEM Solutions</span>
          </div>
          <div className="topbar-right">
            <span>Plot 9332, Teemane Way, CBD, Jwaneng</span>
            <span>+267 75 665 268</span>
          </div>
        </header>

        <nav className="navbar">
          <div className="brand">
            <img src={logo} alt="Pineshare Logo" />
          </div>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? 'active-link' : '')}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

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

        <footer className="footer">
          <p>
            © 2026 Pineshare. Built for mining supply and ground support excellence. Member of{' '}
            <a href="https://broadhorizongroup.co.bw/" target="_blank" rel="noreferrer">Broad Horizon Group</a>{' '}
            · Designed by Maano Digitals
          </p>
        </footer>

        <Link to="/contact" className="fixed-cta fixed-cta-top">
          Request a quote
        </Link>
        <Link to="/contact" className="fixed-cta fixed-cta-bottom">
          Talk to Sebian
        </Link>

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
