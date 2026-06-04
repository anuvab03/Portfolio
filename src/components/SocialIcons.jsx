import React from 'react';
import './SocialIcons.css';

/**
 * Social Icons Component
 * Displays animated social media links with smooth hover effects.
 * Features:
 * - Hover scale animation
 * - Floating animation
 * - Smooth transitions
 * - Modern UI appearance
 */
const SocialIcons = ({ socialLinks }) => {
  const icons = [
    { name: 'GitHub', icon: '🐙', url: socialLinks.github },
    { name: 'LinkedIn', icon: '💼', url: socialLinks.linkedin },
    { name: 'Twitter', icon: '🐦', url: socialLinks.twitter },
    { name: 'Instagram', icon: '📸', url: socialLinks.instagram },
  ];

  return (
    <div className="social-icons">
      {icons.map((social, index) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon"
          title={social.name}
          style={{
            animationDelay: `${index * 0.1}s`,
          }}
        >
          <span className="icon-emoji">{social.icon}</span>
          <span className="icon-tooltip">{social.name}</span>
        </a>
      ))}
    </div>
  );
};

export default SocialIcons;