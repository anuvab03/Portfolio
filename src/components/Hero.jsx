import React from 'react';
import './Hero.css';
import SocialIcons from './SocialIcons';

/**
 * Hero Component
 * Displays the main introduction section with name, title, description,
 * call-to-action buttons, and social media links.
 */
const Hero = ({ siteProps }) => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            {/* Badge */}
            <span className="hero-badge">Welcome to my portfolio</span>

            {/* Main Heading */}
            <h1 className="hero-title">{siteProps.name}</h1>

            {/* Animated Subtitle */}
            <h2 className="hero-subtitle">
              <span className="typed-text">{siteProps.title}</span>
            </h2>

            {/* Description */}
            <p className="hero-description">{siteProps.description}</p>

            {/* Call-to-Action Buttons */}
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Work
                <span>→</span>
              </a>
              <a href="#contact" className="btn btn-outline">
                Get In Touch
              </a>
            </div>

            {/* Social Media Icons with animations */}
            <SocialIcons socialLinks={siteProps.socialLinks} />
          </div>

          {/* Hero Image Section */}
          <div className="hero-image">
            <div className="image-wrapper">
              <div className="floating-image">
                <span className="emoji">👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;