// Displays one trainer. Props: trainer (object from data.js)
function TrainerCard({ trainer }) {
  if (!trainer) return null
  const name = String(trainer.name || 'FitZone Trainer')
  const specialty = String(trainer.specialty || 'Fitness Coach')
  const socialLinks = Array.isArray(trainer.socialLinks)
    ? trainer.socialLinks.filter((social) =>
        social?.name && /^https?:\/\//i.test(social.url || '')
      )
    : [];

  return (
    <article className="card trainer-card">
      <div className="card-image trainer-image">
        <img
          src={trainer.image || '/images/hero_gym.jpg'}
          alt={`Portrait of ${name}, ${specialty}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null
            event.currentTarget.src = '/images/hero_gym.jpg'
          }}
        />
      </div>

      <div className="card-body">
        <p className="trainer-specialty">{specialty}</p>
        <h3>{name}</h3>
        {trainer.experience && <p className="trainer-experience">⭐ {trainer.experience}</p>}
        {trainer.description && <p>{trainer.description}</p>}

        {socialLinks.length > 0 && (
          <div className="socials" aria-label={`${name} social links`}>
            {socialLinks.map((social) => (
              <a
                key={`${social.name}-${social.url}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on ${social.name} (opens in a new tab)`}
              >
                {social.name.slice(0, 2)}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default TrainerCard
