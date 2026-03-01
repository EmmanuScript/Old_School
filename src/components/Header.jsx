import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-icon">KC</div>
          <div className="logo-text">
            <div className="logo-title">Kings College</div>
            <div className="logo-subtitle">Old Students Association</div>
          </div>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
          <Link
            to="/"
            className={`nav-link ${isActive("/")}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/events"
            className={`nav-link ${isActive("/events")}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Events
          </Link>
          <Link
            to="/portal"
            className={`nav-link ${isActive("/portal")}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Portal
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
