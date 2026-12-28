function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="about-container">
        <header className="about-intro">
          <img
            className="about-portrait"
            srcSet="/images/profile-480.webp 480w, /images/kadam-shah-about.webp 1200w" sizes="(max-width:740px) 60vw, 340px" src="/images/kadam-shah-about.webp"
            alt="Portrait of Kadam Shah"
          />
          <div className="about-intro-copy">
            <p className="section-label">ABOUT ME</p>
            <h1 id="about-title">About Kadam Shah</h1>
            <p className="about-lead">
              Cricket has been part of my life since 2002. My journey brings
              together playing experience, a career in IT and an interest in
              contributing to cricket beyond the field.
            </p>
          </div>
        </header>

        <section className="about-editorial-row" aria-labelledby="about-cricket-title">
          <div className="about-editorial-heading">
            <p className="section-label">THE GAME</p>
            <h2 id="about-cricket-title">A Journey Shaped by Cricket</h2>
          </div>
          <div className="about-editorial-body">
            <p>
              I began training at Sardar Patel Stadium in Ahmedabad in 2002,
              at the age of 13. I played as a right-arm fast bowler and
              bowling-first all-rounder, batting at Nos. 4, 5 and 6.
            </p>
            <dl className="about-playing-profile">
              <div>
                <dt>Primary role</dt>
                <dd>Right-arm fast bowler</dd>
              </div>
              <div>
                <dt>Playing style</dt>
                <dd>Bowling-first all-rounder</dd>
              </div>
              <div>
                <dt>Batting positions</dt>
                <dd>Nos. 4, 5 and 6</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="about-editorial-row" aria-labelledby="about-mentors-title">
          <div className="about-editorial-heading">
            <p className="section-label">PEOPLE WHO HELPED SHAPE MY JOURNEY</p>
            <h2 id="about-mentors-title">Coaches &amp; Mentors</h2>
          </div>
          <div className="about-mentor-groups">
            <section className="about-mentor-group" aria-labelledby="about-personal-coaches">
              <h3 id="about-personal-coaches">Coaches I trained and played under</h3>
              <ul>
                <li>Valera Sir</li>
                <li>Govind Panchasra</li>
                <li>Kishor Sir</li>
                <li>Kalpesh Sir</li>
              </ul>
            </section>

            <section className="about-mentor-group" aria-labelledby="about-gca-staff">
              <h3 id="about-gca-staff">Gujarat Cricket Association coaching staff</h3>
              <p>
                I also had the opportunity to learn from members of the Gujarat
                Cricket Association coaching staff.
              </p>
              <ul>
                <li>Mukund Parmar</li>
                <li>Anshuman Gaekwad</li>
                <li>Chetan Sir</li>
                <li>Bhavin Mehta</li>
              </ul>
            </section>
          </div>
        </section>

        <section className="about-editorial-row" aria-labelledby="about-professional-title">
          <div className="about-editorial-heading">
            <p className="section-label">PROFESSIONAL EXPERIENCE</p>
            <h2 id="about-professional-title">Beyond the Cricket Field</h2>
          </div>
          <div className="about-editorial-body">
            <p>
              Alongside cricket, I bring more than 15 years of experience in
              the IT industry. My professional experience includes project
              management, quality assurance, Agile practice, team
              collaboration, planning and stakeholder coordination.
            </p>
          </div>
        </section>

        <section className="about-editorial-row" aria-labelledby="about-direction-title">
          <div className="about-editorial-heading">
            <p className="section-label">LOOKING AHEAD</p>
            <h2 id="about-direction-title">My Direction Today</h2>
          </div>
          <div className="about-editorial-body">
            <p>
              I am interested in cricket coaching development, academy
              management and sports management, as well as cricket business
              collaborations and partnerships involving sports technology and
              IT.
            </p>
          </div>
        </section>
      </div>
    </section>
  );
}

export default About;
