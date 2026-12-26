function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-container">

        {/* Section Heading */}
        <div className="about-heading">
          <p className="section-label">ABOUT ME</p>
          <h2>
            More Than <span>Just Cricket</span>
          </h2>
        </div>

        {/* About Content */}
        <div className="about-content">

          <div className="about-text">
            <h3>My Journey. My Passion. My Identity.</h3>

            <p>
              My cricket journey began at the age of 13
              at Sardar Patel Stadium, Ahmedabad, under
              the guidance of Valera Sir.
            </p>

            <p>
              Over the years, cricket has taken me through
              competitive playing experiences, selections,
              recognitions and opportunities to grow both
              on and off the field.
            </p>

            <p>
              Beyond playing, my involvement in cricket
              has expanded into academy development,
              leadership, sports entrepreneurship and
              the cricket equipment industry.
            </p>

            <p>
              Today, I see cricket as more than a sport.
              It is a journey of discipline, learning,
              teamwork and continuous development.
            </p>
          </div>

          {/* Cricket Identity */}
          <div className="about-highlights">

            <div className="highlight-item">
              <h3>13</h3>
              <p>Age when my cricket journey began</p>
            </div>

            <div className="highlight-item">
              <h3>Fast Bowler</h3>
              <p>Primary playing role</p>
            </div>

            <div className="highlight-item">
              <h3>All-Rounder</h3>
              <p>Cricket playing identity</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;