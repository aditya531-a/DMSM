import { useState } from 'react';
import {
  FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaInstagram, FaTwitter, FaYoutube, FaFacebook
} from 'react-icons/fa';
import './Contact.css';

/**
 * Contact — Form with validation, social icons, and map placeholder.
 */
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)' }}>
            📬 Contact Us
          </div>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have questions or need guidance? Reach out and we'll get back to you.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Form */}
          <div className="contact-form-card glass-card">
            <h3>Send a Message</h3>
            <p>We'd love to hear from you</p>

            <form onSubmit={handleSubmit}>
              <div className="contact-input-group">
                <label>Your Name</label>
                <input
                  type="text" placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={errors.name ? 'input-error' : ''}
                  id="contact-name"
                />
                {errors.name && <div className="contact-error-msg">{errors.name}</div>}
              </div>

              <div className="contact-input-group">
                <label>Email Address</label>
                <input
                  type="email" placeholder="john@example.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className={errors.email ? 'input-error' : ''}
                  id="contact-email"
                />
                {errors.email && <div className="contact-error-msg">{errors.email}</div>}
              </div>

              <div className="contact-input-group">
                <label>Message</label>
                <textarea
                  placeholder="How can we help you?"
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  className={errors.message ? 'input-error' : ''}
                  id="contact-message"
                />
                {errors.message && <div className="contact-error-msg">{errors.message}</div>}
              </div>

              <button type="submit" className="btn btn-primary contact-submit-btn">
                <FaPaperPlane /> Send Message
              </button>
            </form>

            {submitted && (
              <div className="contact-success">
                ✅ Message sent successfully! We'll get back to you soon.
              </div>
            )}
          </div>

          {/* Info */}
          <div className="contact-info-card glass-card">
            <div>
              <h3>Contact Information</h3>
              <p>Reach us through any of these channels</p>
            </div>

            <div className="contact-info-items">
              <div className="contact-info-item">
                <div className="info-icon"><FaEnvelope /></div>
                <div className="info-text">
                  <h4>Email</h4>
                  <p>support@fitfuel.com</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="info-icon"><FaPhone /></div>
                <div className="info-text">
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="info-icon"><FaMapMarkerAlt /></div>
                <div className="info-text">
                  <h4>Location</h4>
                  <p>123 Fitness Ave, New York, NY 10001</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="contact-map">
              <FaMapMarkerAlt /> Gym Location Map
            </div>

            {/* Social Media */}
            <div className="contact-socials">
              <a href="#" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="social-icon" aria-label="YouTube"><FaYoutube /></a>
              <a href="#" className="social-icon" aria-label="Facebook"><FaFacebook /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
