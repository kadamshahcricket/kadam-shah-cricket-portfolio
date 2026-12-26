import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Portfolio Logo */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
        >
          KADAM<span>SHAH</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? 'active' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#playing-career" onClick={closeMenu}>Playing Career</a>
          <a href="#achievements" onClick={closeMenu}>Achievements</a>
          <a href="#coaching" onClick={closeMenu}>Coaching</a>
          <a href="#cricket-industry" onClick={closeMenu}>Industry</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;