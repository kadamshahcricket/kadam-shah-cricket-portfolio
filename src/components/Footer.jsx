import { Link, NavLink } from "react-router";
import Social from "../components/Social";
import WhatsApp from "./WhatsApp";
const year = new Date().getFullYear();
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="row">
          <div>
            <Link className="word" to="/">
              KADAM <span>SHAH.</span>
            </Link>
            <p>
              Former Cricketer · Cricket Coach & Mentor · Founder of KhelXI
              Sports
            </p>
          </div>
          <div className="foot">
            <NavLink to="/playing-career">Playing Career</NavLink>
            <Link to="/about">My journey</Link>
            <Link to="/achievements">Awards</Link>
            <Link to="/cricket-industry">KhelXI Sports</Link>
            <Link to="/#sportsgood">Sportsgood</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="row">
          <small>© {year} Kadam Shah</small>
          <Social ids={[1, 2, 3, 4]} />
          <button
            onClick={() => {
              window.scrollTo({ top: 0 });
              document.getElementById("top").focus({ preventScroll: true });
            }}
          >
            Back to top ↑
          </button>
        </div>
      </div>
      <WhatsApp floating />
    </footer>
  );
}
