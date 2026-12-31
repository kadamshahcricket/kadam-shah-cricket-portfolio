import { Link, NavLink } from "react-router";
import { whatsapp } from "../config/whatsapp";
import { email } from "./Actions";
import { Icon } from "./Details";
import Social from "./Social";
import WhatsApp from "./WhatsApp";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-columns">
          <div className="footer-identity">
            <Link className="word" to="/">
              KADAM <span>SHAH</span>
            </Link>
            <p>Cricket Coach &amp; Mentor</p>
            <p>Ahmedabad, India</p>
            <Social ids={[0, 3, 1, 4]} iconsOnly />
          </div>
          <nav aria-label="Explore">
            <h2>Explore</h2>
            <NavLink to="/about">About Me</NavLink>
            <NavLink to="/playing-career">Playing Career</NavLink>
            <NavLink to="/achievements">Achievements</NavLink>
            <NavLink to="/coaching">Coaching &amp; Mentoring</NavLink>
          </nav>
          <nav aria-label="Connect">
            <h2>Connect</h2>
            <Link to="/contact#professional-opportunities">
              Professional Opportunities
            </Link>
            <a
              href={whatsapp.general}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (opens in new tab)"
            >
              WhatsApp
            </a>
            <a href={email}>Email</a>
            <NavLink to="/contact">Contact Me</NavLink>
          </nav>
        </div>
        <div className="row footer-bottom">
          <small>© {year} Kadam Shah</small>
          <button
            onClick={() => {
              window.scrollTo({ top: 0 });
              document.getElementById("top").focus({ preventScroll: true });
            }}
          >
            Back to top <Icon name="arrowUp" />
          </button>
        </div>
      </div>
      <WhatsApp floating />
    </footer>
  );
}
