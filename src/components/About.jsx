import React from 'react';
import './About.css';

/**
 * About Component
 * Displays information about the portfolio owner including background,
 * professional summary, and key achievements.
 */
const About = ({ siteProps }) => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Get to know me better</p>

        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm a passionate Computer Science student with a strong interest in cutting-edge technologies.
              My journey in tech has been driven by curiosity and a desire to solve complex problems.
            </p>
            <p className="about-paragraph">
              With experience in AI, Machine Learning, and Web Development, I strive to create solutions
              that make a meaningful impact. I'm constantly learning and exploring new technologies to
              expand my skill set.
            </p>
            <p className="about-paragraph">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source
              projects, or sharing knowledge with the community.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">Projects Completed</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">10+</h3>
              <p className="stat-label">Technologies</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Dedication</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;