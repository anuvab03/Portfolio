import React, { useState } from 'react';
import './Contact.css';

/**
 * Contact Component
 * Displays contact information and provides a contact form for users to reach out.
 */
const Contact = ({ siteProps }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's work together on something amazing</p>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${siteProps.email}`}>{siteProps.email}</a>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📱</div>
              <div>
                <h3>Phone</h3>
                <p>{siteProps.phone}</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h3>Location</h3>
                <p>{siteProps.location}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-secondary">
              {submitted ? 'Message Sent! ✓' : 'Send Message'}
              <span>→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;