// Displays one testimonial. Props: testimonial (object from data.js)
function TestimonialCard({ testimonial }) {
  if (!testimonial) return null
  // First letter of the name, used as a simple avatar
  const name = String(testimonial.name || 'Member')
  const initial = name.charAt(0)

  return (
    <article className="card testimonial-card">
      <p className="stars" aria-label="5 out of 5 stars">★★★★★</p>
      <blockquote>“{testimonial.text}”</blockquote>
      <div className="testimonial-author">
        <span className="avatar" aria-hidden="true">{initial}</span>
        <div>
          <p className="author-name">{name}</p>
          <p className="author-role">{testimonial.role || 'FitZone Member'}</p>
        </div>
      </div>
    </article>
  )
}

export default TestimonialCard
