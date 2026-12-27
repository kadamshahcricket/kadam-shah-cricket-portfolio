function Coaching() {
  const coachingResponsibilities = [
    {
      number: '01',
      title: 'Player Development',
      description:
        'Worked with players as part of the academy coaching experience.',
    },
    {
      number: '02',
      title: 'Training Sessions',
      description:
        'Personally conducted cricket coaching sessions while continuing to play.',
    },
    {
      number: '03',
      title: 'Admissions & Operations',
      description:
        'Managed student admissions and academy operations alongside playing.',
    },
    {
      number: '04',
      title: 'Academy Experience',
      description:
        'Approximately 50 students across the academy management period.',
    },
  ];

  const professionalLearning = [
    {
      title: 'ICC Coaching Foundation Certificate',
      detail: 'Completed 17 December 2026.',
    },
    {
      title: 'Cricket Coach Skills Programme',
      detail: 'Completed through Beep Learning and passed the skill test.',
    },
    {
      title: 'Sports Management Course',
      detail: 'Completed a course through Beep.',
    },
  ];

  return (
    <section id="coaching" className="coaching-section">
      <div className="coaching-container">
        <div className="coaching-heading">
          <p className="section-label">COACHING & ACADEMY MANAGEMENT</p>

          <h2>
            Coaching & <span>Academy Journey</span>
          </h2>

          <p className="coaching-role">Cricket Coach in Development</p>
          <p>
            Practical coaching experience and academy management alongside
            continued playing, supported by ongoing professional learning.
          </p>
        </div>

        <section
          className="coaching-experience"
          aria-labelledby="coaching-experience-heading"
        >
          <h3 className="coaching-subheading" id="coaching-experience-heading">
            Practical Coaching Experience
          </h3>

          <div className="coaching-intro">
            <div className="coaching-main-card">
              <span className="coaching-year">FOUNDED APRIL 2017</span>

              <h4>Balance Cricket Academy</h4>

              <p>
                I founded Balance Cricket Academy, later known as GETABAT
                Cricket Academy. I personally conducted coaching sessions and
                managed academy operations while continuing my playing career.
              </p>
            </div>

            <div className="coaching-highlights">
              {coachingResponsibilities.map((responsibility) => (
                <article
                  className="coaching-highlight-card"
                  key={responsibility.number}
                >
                  <span aria-hidden="true">{responsibility.number}</span>

                  <div>
                    <h4>{responsibility.title}</h4>
                    <p>{responsibility.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="coaching-learning"
          aria-labelledby="coaching-learning-heading"
        >
          <div className="coaching-learning-heading">
            <p className="section-label">COACH DEVELOPMENT</p>
            <h3 id="coaching-learning-heading">Professional Learning</h3>
          </div>

          <div className="coaching-learning-grid">
            {professionalLearning.map((item) => (
              <article className="coaching-learning-card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

export default Coaching;
