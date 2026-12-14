import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import { stats, popularPrograms, features, testimonials } from '../data/data.js'

function Home() {
  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="stats" aria-label="FitZone in numbers">
        <dl className="container stats-grid">
          {stats.map((stat) => (
            <div key={stat.id} className="stat">
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-number">{stat.number}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Popular Programs */}
      <section className="section">
        <div className="container">
          <SectionTitle
            subtitle="Our Programs"
            title="Popular Programs"
            text="Choose a program that matches your goals, from building muscle to finding balance."
          />
          <div className="grid grid-4">
            {popularPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-dark">
        <div className="container">
          <SectionTitle subtitle="Why FitZone" title="Why Choose Us" />
          <div className="grid grid-4">
            {features.map((feature) => (
              <div key={feature.id} className="feature">
                <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-light">
        <div className="container">
          <SectionTitle subtitle="Testimonials" title="What Our Members Say" />
          <div className="grid grid-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta">
        <div className="container cta-inner">
          <h2>Ready to Start Your Fitness Journey?</h2>
          <p>Join today and get a free fitness assessment with one of our coaches.</p>
          <Link to="/pricing" className="btn btn-light">Join FitZone Today</Link>
        </div>
      </section>
    </>
  )
}

export default Home
