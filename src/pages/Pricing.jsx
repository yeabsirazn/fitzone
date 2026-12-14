import { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import PricingCard from '../components/PricingCard.jsx'
import { membershipPlanService } from '../services/dataService'

function Pricing() {
  const [pricingPlans, setPricingPlans] = useState([])

  useEffect(() => {
    let active = true
    membershipPlanService.list()
      .then((payload) => active && setPricingPlans(payload.data.map((plan) => ({
        id: plan.id,
        name: plan.name,
        price: Number(plan.price),
        features: Array.isArray(plan.benefits) ? plan.benefits : [],
        buttonText: `Choose ${plan.name}`,
        popular: plan.name === 'Standard',
      }))))
      .catch(() => {})
    return () => { active = false }
  }, [])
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
