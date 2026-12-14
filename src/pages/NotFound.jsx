import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found section">
      <div className="container">
        <p className="eyebrow">404 Error</p>
        <h1>Page Not Found</h1>
        <p>The page you requested does not exist or may have moved.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  )
}

export default NotFound
