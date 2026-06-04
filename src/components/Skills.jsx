import React from 'react';
import './Skills.css';

/**
 * Skills Component
 * Displays technical skills organized by category with visual progress indicators.
 */
const Skills = ({ siteProps }) => {
  const skillsData = [
    {
      category: 'Frontend',
      skills: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    },
    {
      category: 'AI/ML',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Deep Learning', 'NLP'],
    },
    {
      category: 'Tools',
      skills: ['Git', 'Docker', 'VS Code', 'Figma', 'Linux'],
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="skills-grid">
          {skillsData.map((skillSet, index) => (
            <div key={skillSet.category} className="skill-category" style={{ animationDelay: `${index * 0.1}s` }}>
              <h3 className="category-title">{skillSet.category}</h3>
              <div className="skills-list">
                {skillSet.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;