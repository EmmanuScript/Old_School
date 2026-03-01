import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>
              Connecting generations of Kings College alumni, fostering
              excellence, and supporting the next generation of leaders.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/events">Events</a>
              </li>
              <li>
                <a href="/portal">Portal</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact</h3>
            <ul className="footer-contact">
              <li>📧 info@kingsalumni.org</li>
              <li>📱 +234 800 123 4567</li>
              <li>📍 Kings College, Lagos Island, Lagos</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-links">
              <a href="#facebook" className="social-link">
                Facebook
              </a>
              <a href="#twitter" className="social-link">
                Twitter
              </a>
              <a href="#instagram" className="social-link">
                Instagram
              </a>
              <a href="#linkedin" className="social-link">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} Kings College Old Students Association. All
            rights reserved.
          </p>
          <p className="motto">Fervet Opus in Campis</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
