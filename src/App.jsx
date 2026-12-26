import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import About from './sections/About';
import PlayingCareer from './sections/PlayingCareer';
import Achievements from './sections/Achievements';
import Coaching from './sections/Coaching';
import CricketIndustry from './sections/CricketIndustry';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="portfolio">
      <Navbar />
      <section id="home" className="hero">

        <div className="hero-content">

          <p className="hero-label">
            CRICKET • PASSION • PERFORMANCE
          </p>

          <h1>
            KADAM <span>SHAH</span>
          </h1>

          <h2>
            Cricketer | Fast-Bowling All-Rounder
          </h2>

          <p className="hero-description">
            A cricket journey built on passion, discipline,
            performance and leadership.
          </p>

          <div className="hero-buttons">
            <a href="#playing-career">Explore My Journey</a>
            <a href="#contact">Contact Me</a>
          </div>
           

        </div>

      </section>
      <About />
      <PlayingCareer />
      <Achievements />
      <Coaching />
      <CricketIndustry />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;