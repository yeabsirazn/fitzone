import { Link } from 'react-router-dom'

// Displays one program.
// Props:
//   program    - object from data.js
//   buttonText - text on the button (default "Learn More")
//   buttonLink - where the button goes (default "/programs")
function ProgramCard({ program, buttonText = 'Learn More', buttonLink = '/programs' }) {
  return (
    <article className="card program-card">
      <div className="card-image">
        <img src={program.image} alt={`${program.name} at FitZone`} loading="lazy" />
        {/* Only show the category badge if the program has one */}
        {program.category && <span className="badge">{program.category}</span>}
      </div>

      <div className="card-body">
        <h3>{program.name}</h3>
        <p>{program.description}</p>

        {/* Level and duration are only shown on the Programs page */}
        {program.level && (
          <ul className="program-meta">
            <li>📊 {program.level}</li>
            <li>⏱️ {program.duration}</li>
          </ul>
        )}

        <Link to={buttonLink} className="btn btn-primary btn-small">
          {buttonText}
        </Link>
      </div>
    </article>
  )
}

export default ProgramCard
