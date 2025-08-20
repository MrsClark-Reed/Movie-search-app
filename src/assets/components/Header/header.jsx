import React, { useState } from "react";
import "./header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      {/* Overlay */}
      <div
        className={`overlay ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      ></div>

      <header className="header">
        <div className="header-logo">🎬 MovieReview</div>

        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <ul>
            <li><a href="/" onClick={toggleMenu}>Home</a></li>
            <li><a href="/reviews" onClick={toggleMenu}>Reviews</a></li>
            <li><a href="/top-rated" onClick={toggleMenu}>Top Rated</a></li>
            <li><a href="/about" onClick={toggleMenu}>About</a></li>
          </ul>
        </nav>

        <div className="hamburger" onClick={toggleMenu}>
          {menuOpen ? "✕" : "☰"}
        </div>
      </header>
    </>
  );
}

export default Header;