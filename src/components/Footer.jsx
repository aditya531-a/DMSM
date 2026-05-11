import { useState, useEffect } from 'react';
import {
  FaDumbbell, FaArrowUp, FaInstagram, FaTwitter,
  FaYoutube, FaFacebook
} from 'react-icons/fa';
import './Footer.css';

/**
 * Footer — Multi-column footer with links, social, copyright, and back-to-top button.
 */
const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer-content">
            {/* About */}
            <div className="footer-about">
              <div className="footer-logo">
                <div className="footer-logo-icon"><FaDumbbell /></div>
                <span>FitFuel</span>
              </div>
              <p>
                Your all-in-one fitness and nutrition platform. Premium supplements,
                structured workout plans, and expert guidance to help you achieve
                your fitness goals.
              </p>
              <div className="footer-socials">
                <a href="#" className="footer-social-btn" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" className="footer-social-btn" aria-label="Twitter"><FaTwitter /></a>
                <a href="#" className="footer-social-btn" aria-label="YouTube"><FaYoutube /></a>
                <a href="#" className="footer-social-btn" aria-label="Facebook"><FaFacebook /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h4>Quick Links</h4>
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>Home</a>
              <a href="#supplements" onClick={(e) => { e.preventDefault(); scrollTo('supplements'); }}>Supplements</a>
              <a href="#multivitamins" onClick={(e) => { e.preventDefault(); scrollTo('multivitamins'); }}>Multivitamins</a>
              <a href="#workouts" onClick={(e) => { e.preventDefault(); scrollTo('workouts'); }}>Workout Plans</a>
              <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollTo('pricing'); }}>Pricing</a>
            </div>

            {/* Support */}
            <div className="footer-column">
              <h4>Support</h4>
              <a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo('faq'); }}>FAQ</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}>Contact Us</a>
              <a href="#">Shipping Policy</a>
              <a href="#">Return Policy</a>
              <a href="#">Terms of Service</a>
            </div>

            {/* Resources */}
            <div className="footer-column">
              <h4>Resources</h4>
              <a href="#">Fitness Blog</a>
              <a href="#">Nutrition Guides</a>
              <a href="#">Workout Library</a>
              <a href="#">Supplement Science</a>
              <a href="#">Community Forum</a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} FitFuel. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
    </>
  );
};

export default Footer;
