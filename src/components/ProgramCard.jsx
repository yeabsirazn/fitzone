
import { Link } from 'react-router-dom'

function ProgramCard({
  program,
  buttonText = 'Learn More',
  buttonLink = '/programs',
}) {
  if (!program) return null
  const name = String(program.name || 'Fitness Program')
  const description = String(program.description || 'Explore this fitness program.')
  const image = program.image || '/images/hero_gym.jpg'

  return (
    <article className="card program-card">
      <div className="card-image">
        <img
          src={image}
          alt={`${name} fitness program`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = '/images/hero_gym.jpg'
          }}
        />

        {program.category && (
          <span className="badge">{program.category}</span>
        )}
      </div>

      <div className="card-body">
        <h3>{name}</h3>
        <p>{description}</p>

        {(program.level || program.duration) && (
          <ul className="program-meta">
            {program.level && (
              <li>
                <span aria-hidden="true">📊 </span>
                {program.level}
              </li>
            )}

            {program.duration && (
              <li>
                <span aria-hidden="true">⏱️ </span>
                {program.duration}
              </li>
            )}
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
