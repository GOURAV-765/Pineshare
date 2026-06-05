import { products } from '../data'

const Products = () => {
  return (
    <div className="page-content">
      <section className="section-card products-page">
        <div className="section-intro">
          <span className="section-pill">Products</span>
          <h2>Mining consumables and ground support inventory.</h2>
          <p>
            A broad portfolio of supplies, from friction bolts and mesh to high-voltage cables and testing equipment.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={index}>
              <img src={product.image} alt={product.title} className="product-image" />
              <div className="product-card-body">
                <h3>{product.title}</h3>
                <p className="product-amount">{product.amount}</p>
                <p>{product.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Products
