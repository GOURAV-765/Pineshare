import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data'
import FadeUp from '../components/FadeUp'

const categories = ['All', 'Ground Support', 'Cables & Power', 'Safety Accessories']

const getProductCategory = (title) => {
  const t = title.toLowerCase()
  if (t.includes('cable') || t.includes('voltage')) {
    return 'Cables & Power'
  }
  if (t.includes('belt') || t.includes('miner')) {
    return 'Safety Accessories'
  }
  return 'Ground Support'
}

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = products.filter((product) => {
    if (activeCategory === 'All') return true
    return getProductCategory(product.title) === activeCategory
  })

  return (
    <div className="products-page-container">
      {/* Products Catalog */}
      <section className="section-padding section-bg-dark">
        <div className="container">
          <FadeUp>
            <div className="section-header center">
              <span className="section-pill">Our Products</span>
              <h2>Mining Consumables & Ground Support Inventory</h2>
              <p>
                A broad portfolio of safety-critical supplies, from friction bolts and support mesh to heavy mine cables.
              </p>
            </div>
          </FadeUp>

          {/* Interactive Category Filter Tabs */}
          <FadeUp>
            <div className="products-filter-container">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Product Grid */}
          <div className="product-grid">
            {filteredProducts.map((product, index) => (
              <FadeUp key={`${product.title}-${index}`}>
                <article className="product-card" style={{ height: '100%' }}>
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="product-card-body">
                    <h3>{product.title}</h3>
                    <span className="product-amount-badge">{product.amount}</span>
                    <p>{product.description}</p>
                    
                    <div className="product-card-footer">
                      <Link
                        to="/contact"
                        state={{ productInterest: product.title }}
                        className="btn btn-secondary"
                      >
                        Request a Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="section-padding section-bg-slate">
        <div className="container">
          <FadeUp>
            <div className="value-banner">
              <span className="section-pill">Custom Fabrication</span>
              <h2>Need Custom Specifications?</h2>
              <p>
                Pineshare manufactures ground support products tailored directly to client engineering diagrams and site geology conditions. Speak with Sebian or Bonolo to schedule a technical consultation at our Jwaneng fabrication depot.
              </p>
              <div style={{ marginTop: '1.5rem' }}>
                <Link to="/contact" className="btn btn-primary">Speak to an Engineer</Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  )
}

export default Products
