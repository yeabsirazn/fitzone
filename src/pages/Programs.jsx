
import { useEffect, useState } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import ProgramCard from '../components/ProgramCard.jsx';
import { categories } from '../data/data.js';
import { programService } from '../services/dataService';

function Programs() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    let active = true;
    programService.list()
      .then((payload) => active && setPrograms(payload.data))
      .catch(() => active && setPrograms([]));
    return () => { active = false; };
  }, []);

  // Keep only the programs that match the selected category
  const filteredPrograms =
    activeCategory === 'All'
      ? programs
      : programs.filter((program) => program.category === activeCategory);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">What We Offer</p>
          <h1>Our Programs</h1>
          <p>
            Find the workout that fits your goals, schedule and fitness level.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            subtitle="Choose Your Path"
            title="Browse by Category"
          />

          <div
            className="filters"
            role="group"
            aria-label="Filter programs by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? 'filter-btn active'
                    : 'filter-btn'
                }
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-3">
            {filteredPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                buttonText="Join Program"
                buttonLink="/pricing"
              />
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <p className="empty-message">
              No programs found in this category.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export default Programs;
