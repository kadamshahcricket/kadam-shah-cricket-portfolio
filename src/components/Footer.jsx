import { NavLink, useInRouterContext } from 'react-router';

const currentYear = new Date().getFullYear();

function RouteLink({ to, fallbackHref, className, children }) {
  const insideRouter = useInRouterContext();

  if (!insideRouter) {
    return (
      <a href={fallbackHref} className={className}>
        {children}
      </a>
    );
  }

  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) => [className, isActive && 'active'].filter(Boolean).join(' ')}
    >
      {children}
    </NavLink>
  );
}

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Identity */}
        <div className="footer-brand">
          <RouteLink to="/" fallbackHref="#home" className="footer-logo">
            KADAM<span>SHAH</span>
          </RouteLink>

          <p>
            A journey through cricket, leadership,
            coaching and sports entrepreneurship.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="footer-navigation">
          <h3>Explore</h3>

          <RouteLink to="/" fallbackHref="#home">Home</RouteLink>
          <RouteLink to="/about" fallbackHref="#about">About</RouteLink>
          <RouteLink to="/playing-career" fallbackHref="#playing-career">Playing Career</RouteLink>
          <RouteLink to="/achievements" fallbackHref="#achievements">Achievements</RouteLink>
          <RouteLink to="/coaching" fallbackHref="#coaching">Coaching</RouteLink>
          <RouteLink to="/cricket-industry" fallbackHref="#cricket-industry">Cricket Industry</RouteLink>
          <RouteLink to="/it-experience" fallbackHref="#it-experience">IT Experience</RouteLink>
          <RouteLink to="/contact" fallbackHref="#contact">Contact</RouteLink>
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
