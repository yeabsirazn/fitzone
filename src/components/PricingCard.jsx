import { Link } from 'react-router-dom'

// Displays one pricing plan. Props: plan (object from data.js)
function PricingCard({ plan }) {
  if (!plan) return null
  const features = Array.isArray(plan.features) ? plan.features.filter(Boolean) : []
  return (
    // Add the "popular" class to highlight the most popular plan
    <article className={plan.popular ? 'card pricing-card popular' : 'card pricing-card'}>
      {plan.popular && <span className="popular-badge">Most Popular</span>}

      <h3>{plan.name}</h3>
      <p className="price">
        <span className="price-amount">{plan.price} ETB</span>
        <span className="price-period">/month</span>
      </p>

      <ul className="pricing-features">
        {features.map((feature) => (
          <li key={feature}>✔ {feature}</li>
        ))}
      </ul>

      <Link
        to="/contact"
        className={plan.popular ? 'btn btn-primary' : 'btn btn-dark'}
      >
        {plan.buttonText}
      </Link>
    </article>
  )
}

export default PricingCard
