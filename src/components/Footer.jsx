import React from 'react';
import './Footer.css';

/**
 * Footer Component
 * Displays footer information including copyright and quick links.
 */
const Footer = ({ siteProps }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <div className="footer-section">
              <h3 className="footer-title">Portfolio</h3>
              <p className="footer-description">Building beautiful digital experiences with modern technologies.</p>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="footer-section">
              <h3 className="footer-title">Follow</h3>
              <div className="footer-socials">
                <a href={siteProps.socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={siteProps.socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={siteProps.socialLinks.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {currentYear} {siteProps.name}. All rights reserved. | Built with React & ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;