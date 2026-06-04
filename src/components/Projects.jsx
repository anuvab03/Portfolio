import React from 'react';
import './Projects.css';

/**
 * Projects Component
 * Showcases portfolio projects with descriptions and links.
 */
const Projects = ({ siteProps }) => {
  const projectsData = [
    {
      id: 1,
      title: 'AI Chat Application',
      description: 'An intelligent chatbot powered by NLP and machine learning.',
      icon: '🤖',
      technologies: ['Python', 'TensorFlow', 'React'],
      link: '#',
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      description: 'Full-stack web application with secure payment integration.',
      icon: '🛒',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: '#',
    },
    {
      id: 3,
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard for real-time data analysis and insights.',
      icon: '📊',
      technologies: ['React', 'D3.js', 'PostgreSQL'],
      link: '#',
    },
    {
      id: 4,
      title: 'Mobile Fitness Tracker',
      description: 'Cross-platform app for tracking fitness goals and progress.',
      icon: '💪',
      technologies: ['React Native', 'Firebase'],
      link: '#',
    },
    {
      id: 5,
      title: 'Image Recognition System',
      description: 'Deep learning model for accurate image classification.',
      icon: '🖼️',
      technologies: ['PyTorch', 'Python', 'OpenCV'],
      link: '#',
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio with smooth animations.',
      icon: '💼',
      technologies: ['React', 'CSS3', 'JavaScript'],
      link: '#',
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Showcasing my best work</p>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className="project-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="project-icon">{project.icon}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.link} className="project-link">
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;