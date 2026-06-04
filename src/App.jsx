import React, { useState, useEffect } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Main App Component
 * Serves as the root component for the entire portfolio application.
 * Manages global state and routing of different sections.
 */
const App = () => {
  // Configuration object containing portfolio information
  const siteProps = {
    // Personal Information
    name: 'Anuvab Mazumder',
    title: 'Computer Science Student',
    description: 'Passionate about AI, Machine Learning, Deep Learning, Web Development, and Problem Solving.',
    
    // Contact Information
    email: 'anuvab@example.com',
    phone: '+1 (555) 000-0000',
    location: 'Your Location',
    
    // Social Media Links
    socialLinks: {
      github: 'https://github.com/anuvab03',
      linkedin: 'https://linkedin.com/in/anuvab-mazumder',
      twitter: 'https://twitter.com/yourhandle',
      instagram: 'https://instagram.com/yourhandle',
    },
    
    // Portfolio Sections
    sections: {
      hero: true,
      about: true,
      skills: true,
      projects: true,
      contact: true,
    },
    
    // Theme Colors
    theme: {
      primary: '#2b6cb0',
      secondary: '#00c9ff',
      accent: '#c0a631',
      dark: '#111',
      light: '#f0f0f0',
    },
  };

  const [scrollPosition, setScrollPosition] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /**
   * Handle scroll events for navigation highlight
   * Updates the current scroll position state
   */
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-container">
      {/* Navigation component with site branding and menu */}
      <Navigation siteProps={siteProps} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* Main content wrapper */}
      <main className="main-content">
        {/* Hero/Featured section with introduction and CTA buttons */}
        {siteProps.sections.hero && <Hero siteProps={siteProps} />}

        {/* About section describing professional background */}
        {siteProps.sections.about && <About siteProps={siteProps} />}

        {/* Skills section highlighting technical expertise */}
        {siteProps.sections.skills && <Skills siteProps={siteProps} />}

        {/* Projects section showcasing portfolio work */}
        {siteProps.sections.projects && <Projects siteProps={siteProps} />}

        {/* Contact section with contact information and form */}
        {siteProps.sections.contact && <Contact siteProps={siteProps} />}
      </main>

      {/* Footer with copyright and additional links */}
      <Footer siteProps={siteProps} />
    </div>
  );
};

export default App;