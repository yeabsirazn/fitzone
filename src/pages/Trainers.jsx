
import { useEffect, useState } from 'react'
import SectionTitle from '../components/SectionTitle.jsx'
import TrainerCard from '../components/TrainerCard.jsx'
import { trainerService } from '../services/dataService'

function Trainers() {
  const [trainers, setTrainers] = useState([])

  useEffect(() => {
    let active = true
    trainerService.list()
      .then((payload) => active && setTrainers(payload.data.map((trainer) => ({
        ...trainer,
        name: trainer.fullName,
        description: trainer.description,
      }))))
      .catch(() => active && setTrainers([]))
    return () => { active = false }
  }, [])

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Meet The Team</p>
          <h1>Our Trainers</h1>
          <p>Certified, experienced and ready to help you reach your goals.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            subtitle="Expert Coaches"
            title="Train With The Best"
            text="Every FitZone trainer is certified and passionate about helping members succeed."
          />
          <div className="grid grid-4">
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Trainers
