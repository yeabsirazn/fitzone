import SectionTitle from '../components/SectionTitle.jsx'
import PricingCard from '../components/PricingCard.jsx'
import { pricingPlans } from '../data/data.js'

function Pricing() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Membership</p>
          <h1>Pricing Plans</h1>
          <p>Simple monthly plans. No hidden fees. Cancel anytime.</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <SectionTitle
            subtitle="Choose Your Plan"
            title="Invest In Yourself"
            text="Pick the plan that suits you best. You can upgrade at any time."
          />
          <div className="grid grid-3 pricing-grid">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Pricing
