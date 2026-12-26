import highestWicketAward from '../assets/cbca-highest-wicket-taker-2012-13.jpg';
import highestRunAward from '../assets/cbca-highest-run-scorer-2010-11.jpg';

function Achievements() {
  const achievements = [
    {
      year: '2010–2011',
      title: 'Highest Run Scorer',
      organization: 'CBCA Awards',
      presentedBy: 'Narendra Modi',
      image: highestRunAward,
      alt: 'Kadam Shah receiving the CBCA Highest Run Scorer Award from Narendra Modi.',
      description:
        'Recognised for achieving the highest run tally during the award period.',
    },
    {
      year: '2012–2013',
      title: 'Highest Wicket Taker',
      organization: 'CBCA Awards',
      presentedBy: 'Narhari Amin',
      image: highestWicketAward,
      alt: 'Kadam Shah receiving the CBCA Highest Wicket Taker Award from Narhari Amin.',
      description:
        'Recognised for taking the highest number of wickets during the award period.',
    },
  ];

  return (
    <section id="achievements" className="achievements-section">
      <div className="achievements-container">
        <div className="achievements-heading">
          <p className="section-label">
            RECOGNITION & MILESTONES
          </p>

          <h2>
            Achievements <span>& Recognition</span>
          </h2>

          <p>
            Recognition earned through performance,
            dedication and years of involvement in cricket.
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <article
              className="achievement-card"
              key={achievement.year}
            >
              <div className="achievement-image">
                <img
                  src={achievement.image}
                  alt={achievement.alt}
                  loading="lazy"
                />
              </div>

              <span className="achievement-year">
                {achievement.year}
              </span>

              <h3>{achievement.title}</h3>

              <p className="achievement-organization">
                {achievement.organization}
              </p>

              <p className="achievement-description">
                {achievement.description}
              </p>

              <p className="achievement-presenter">
                Presented by: {achievement.presentedBy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;
