import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="page-content">
      <section className="section-card notfound-page">
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist. Use the navigation above to return to the Pineshare website.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </section>
    </div>
  )
}

export default NotFound
