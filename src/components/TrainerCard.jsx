// Simple SVG icons for social media (no extra library needed)
const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://facebook.com',
    path: 'M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.8c0-.5.3-.8 1-.8z',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com',
    path: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm5.2-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5zm3 15a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10z',
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com',
    path: 'M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z',
  },
]

// Displays one trainer. Props: trainer (object from data.js)
function TrainerCard({ trainer }) {
  return (
    <article className="card trainer-card">
      <div className="card-image trainer-image">
        <img src={trainer.image} alt={`Portrait of ${trainer.name}, ${trainer.specialty}`} loading="lazy" />
      </div>

      <div className="card-body">
        <p className="trainer-specialty">{trainer.specialty}</p>
        <h3>{trainer.name}</h3>
        <p className="trainer-experience">⭐ {trainer.experience}</p>
        <p>{trainer.description}</p>

        <div className="socials">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${trainer.name} on ${social.name}`}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d={social.path} fill="currentColor" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export default TrainerCard
