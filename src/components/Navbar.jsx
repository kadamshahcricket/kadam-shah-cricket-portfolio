import { useSyncExternalStore, useState } from "react";
import { NavLink, useInRouterContext } from "react-router";

function RouteLink({ to, fallbackHref, className, onClick, children }) {
  const insideRouter = useInRouterContext();

  if (!insideRouter) {
    return (
      <a href={fallbackHref} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        [className, isActive && "active"].filter(Boolean).join(" ")
      }
      onClick={onClick}
    >
      {children}
    </NavLink>
  );
}

function subscribe(notify) {
  window.addEventListener("portfolio-theme", notify);
  return () => window.removeEventListener("portfolio-theme", notify);
}
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme || "light",
    () => "light",
  );
  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", nextTheme);
    window.dispatchEvent(new Event("portfolio-theme"));

    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {
      // Theme switching still works for this session if storage is unavailable.
    }
  };

  return (
    <header
      className="navbar"
      id="top"
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menuOpen) {
          closeMenu();
          e.currentTarget.querySelector(".menu").focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          closeMenu();
      }}
    >
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <div className="navbar-container wrap row">
        {/* Portfolio Logo */}
        <RouteLink
          to="/"
          fallbackHref="#home"
          className="navbar-logo word"
          onClick={closeMenu}
        >
          KADAM <span>SHAH.</span>
        </RouteLink>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle menu"
          onClick={(e) => {
            e.currentTarget.focus();
            setMenuOpen(!menuOpen);
          }}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Theme Switch */}
        <button
          type="button"
          className="theme-toggle toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {theme === "dark" ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </>
            ) : (
              <path d="M20.4 15.1A8.5 8.5 0 0 1 8.9 3.6 8.5 8.5 0 1 0 20.4 15.1Z" />
            )}
          </svg>
          {theme === "dark" ? "Light" : "Dark"}
        </button>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <RouteLink to="/about" fallbackHref="#about" onClick={closeMenu}>
            About
          </RouteLink>
          <RouteLink
            to="/playing-career"
            fallbackHref="#playing-career"
            onClick={closeMenu}
          >
            Cricket
          </RouteLink>
          <RouteLink
            to="/coaching"
            fallbackHref="#coaching"
            onClick={closeMenu}
          >
            Coaching
          </RouteLink>
          <RouteLink
            to="/cricket-industry"
            fallbackHref="#cricket-industry"
            onClick={closeMenu}
          >
            Ventures
          </RouteLink>
          <RouteLink
            to="/it-experience"
            fallbackHref="#it-experience"
            onClick={closeMenu}
          >
            IT &amp; Leadership
          </RouteLink>
          <RouteLink to="/contact" fallbackHref="#contact" onClick={closeMenu}>
            Contact
          </RouteLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
