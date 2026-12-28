import { Link } from 'react-router';

const careerHighlights = [
  ['2002', 'Cricket journey began'],
  ['2011', 'Cricket World Cup net bowler'],
  ['15+', 'Years in IT'],
];

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-container">
        <div className="hero-content">
          <h1 id="hero-heading">
            Kadam <span>Shah</span>
          </h1>

          <p className="hero-professional-headline">
            Cricketer&nbsp;·&nbsp;Cricket Coach in Development&nbsp;·&nbsp;Cricket Entrepreneur
          </p>

          <p className="hero-description">
            My cricket journey began in 2002. I bring experience in competitive
            cricket, academy management and cricket-related business,
            complemented by more than 15 years in IT.
          </p>

          <div className="hero-buttons">
            <Link to="/playing-career">Explore My Journey</Link>
            <Link to="/contact">Contact Me</Link>
          </div>
        </div>

        <figure className="hero-photo">
          <img
            src="/images/kadam-shah-cricket-hero.webp"
            alt="Kadam Shah in cricket whites tossing a red cricket ball on a cricket ground."
            width="1200"
            height="1600"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <ul className="hero-highlights" aria-label="Career highlights">
          {careerHighlights.map(([year, description]) => (
            <li key={year}>
              <strong>{year}</strong>
              <span>{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
