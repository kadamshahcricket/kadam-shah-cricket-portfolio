function PlayingCareer() {
  const careerMilestones = [
    {
      period: 'Starting Years',
      title: 'The Beginning of My Cricket Journey',
      description:
        'Started playing cricket at the age of 13 at Sardar Patel Stadium, Ahmedabad, under the guidance of Valera Sir.',
      category: 'Cricket Foundation',
    },
    {
      period: 'Junior Cricket',
      title: 'Under-14 National Cricket',
      description:
        'Represented at the Under-14 national level through the Sports Authority of Gujarat.',
      category: 'Junior Cricket',
    },
    {
      period: 'State-Level Exposure',
      title: 'Under-15 State Probables',
      description:
        'Earned selection into the Under-15 state probables.',
      category: 'State Cricket',
    },
    {
      period: 'Competitive Cricket',
      title: 'District & University Cricket',
      description:
        'Participated in district and university-level cricket, gaining valuable competitive experience.',
      category: 'Competitive Cricket',
    },
    {
      period: 'Professional Exposure',
      title: 'KKR Selection Experience',
      description:
        'Experienced the KKR selection process in Ahmedabad.',
      category: 'Cricket Exposure',
    },
    {
      period: '2011',
      title: 'World Cup Net Bowler',
      description:
        'Had the opportunity to serve as a net bowler during the 2011 Cricket World Cup.',
      category: 'International Cricket Exposure',
    },
  ];

  return (
    <section
      id="playing-career"
      className="playing-career-section"
    >
      <div className="career-container">

        <div className="career-heading">
          <p className="section-label">
            MY CRICKET JOURNEY
          </p>

          <h2>
            The Journey <span>So Far</span>
          </h2>

          <p>
            From my early cricket training to competitive
            opportunities, every experience has shaped
            my journey as a cricketer.
          </p>
        </div>

        <div className="career-timeline">

          {careerMilestones.map((milestone, index) => (
            <article
              className="career-item"
              key={milestone.title}
            >
              <div className="career-marker">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="career-card">

                <span className="career-period">
                  {milestone.period}
                </span>

                <h3>{milestone.title}</h3>

                <p>{milestone.description}</p>

                <span className="career-category">
                  {milestone.category}
                </span>

              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default PlayingCareer;