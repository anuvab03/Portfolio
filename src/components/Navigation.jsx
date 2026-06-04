import React from 'react';
import './Navigation.css';

/**
 * Navigation Component
 * Displays the header navigation with logo, menu links, and mobile toggle.
 * Remains fixed at the top of the page for easy access.
 */
const Navigation = ({ siteProps, mobileMenuOpen, setMobileMenuOpen }) => {
  const menuItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo/Brand Section */}
        <div className="nav-logo">
          <span className="logo-icon">💼</span>
          <span className="nav-name">{siteProps.name.split(' ')[0]}</span>
        </div>

        {/* Desktop Navigation Menu */}
        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          {menuItems.map((item) => (
            <li key={item} className="nav-item">
              <a href={`#${item.toLowerCase()}`} className="nav-link">
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle Button */}
        <div className="nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;