import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero">
      {/* Background image. fetchPriority="high" helps it load first. */}
      <img
        className="hero-bg"
        src="/images/hero_gym.jpg"
        alt="Athlete lifting a heavy barbell in the FitZone gym"
        fetchPriority="high"
      />
      <div className="hero-overlay"></div>

      <div className="container hero-content">
        <p className="eyebrow">Welcome to FitZone</p>
        <h1>
          Build Your <span className="accent">Strongest</span> Self
        </h1>
        <p className="hero-subtitle">
          Train smarter. Get stronger. Become the best version of yourself.
        </p>
        <div className="hero-buttons">
          <Link to="/pricing" className="btn btn-primary">Start Training</Link>
          <Link to="/programs" className="btn btn-outline">View Programs</Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
