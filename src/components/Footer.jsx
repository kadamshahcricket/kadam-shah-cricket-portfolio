const currentYear = new Date().getFullYear();

function Footer() {

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Identity */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            KADAM<span>SHAH</span>
          </a>

          <p>
            A journey through cricket, leadership,
            coaching and sports entrepreneurship.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="footer-navigation">
          <h3>Explore</h3>

          <a href="#about">About</a>
          <a href="#playing-career">Playing Career</a>
          <a href="#achievements">Achievements</a>
          <a href="#coaching">Coaching</a>
          <a href="#cricket-industry">Cricket Industry</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {currentYear} Kadam Shah. All rights reserved.
        </p>

        <p>Built with passion for cricket.</p>
      </div>

    </footer>
  );
}

export default Footer;