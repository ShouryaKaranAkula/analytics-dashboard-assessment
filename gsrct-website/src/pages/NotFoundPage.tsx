import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <h1 className="page-title">Page not found</h1>
          <p className="page-subtitle">The page you’re looking for doesn’t exist or was moved.</p>
        </div>

        <div className="card callout">
          <div>
            <div className="card-title">Try one of these</div>
            <div className="card-body">
              Go back to the homepage or use the navigation menu to find what you need.
            </div>
          </div>
          <div className="callout-actions">
            <Link className="btn btn-primary" to="/">
              Home
            </Link>
            <Link className="btn btn-ghost" to="/contact">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

