import { Link } from 'react-router';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>
          Kadam <span>Shah</span>
        </h1>

        <h2>Cricketer | Cricket Coach in Development | Cricket Entrepreneur</h2>

        <p className="hero-description">
          Cricket has been a defining part of my journey since 2002. With
          experience in competitive cricket, academy management and
          cricket-related business initiatives, I am interested in contributing
          to the wider cricket ecosystem.
        </p>

        <div className="hero-buttons">
          <Link to="/playing-career">Explore My Journey</Link>
          <Link to="/contact">Contact Me</Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
