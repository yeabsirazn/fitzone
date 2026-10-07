import SectionTitle from '../components/SectionTitle.jsx'
import { values } from '../data/data.js'

function About() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Our Story</p>
          <h1>About FitZone</h1>
          <p>More than a gym. A community that helps you grow.</p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section">
        <div className="container about-grid">
          <img
            className="about-image"
            src="/images/about_gym.jpg"
            alt="Bright FitZone gym floor with treadmills, racks and dumbbells"
            loading="lazy"
          />
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2>A Modern Fitness Center For Everyone</h2>
            <p>
              FitZone is a modern fitness center in Addis Ababa focused on helping people become
              healthier and stronger. Whether you are just starting out or training for a new
              personal best, our trainers, equipment and community are here to support you.
            </p>
            <p>
              We believe fitness should be simple, enjoyable and available to everyone, at every
              level.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-dark">
        <div className="container grid grid-2">
          <div className="mission-card">
            <span className="feature-icon" aria-hidden="true">🚀</span>
            <h2>Our Mission</h2>
            <p>“To help everyone build a healthier body, stronger mind, and better lifestyle.”</p>
          </div>
          <div className="mission-card">
            <span className="feature-icon" aria-hidden="true">👁️</span>
            <h2>Our Vision</h2>
            <p>“To create a welcoming fitness community where everyone can achieve their goals.”</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-light">
        <div className="container">
          <SectionTitle subtitle="What Drives Us" title="Our Values" />
          <div className="grid grid-4">
            {values.map((value) => (
              <div key={value.id} className="card value-card">
                <span className="feature-icon" aria-hidden="true">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default About
