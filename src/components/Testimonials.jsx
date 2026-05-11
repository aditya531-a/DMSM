import { FaStar } from 'react-icons/fa';
import testimonials from '../data/testimonials';
import './Testimonials.css';

/**
 * Testimonials — User review cards with ratings and transformation stories.
 */
const Testimonials = () => {
  return (
    <section className="testimonials-section section-padding" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-orange-dim)', color: 'var(--accent-orange)' }}>
            ⭐ Testimonials
          </div>
          <h2 className="section-title">Real Results, Real Stories</h2>
          <p className="section-subtitle">
            Hear from our community of athletes who transformed their lives with FitFuel.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card glass-card" key={t.id}>
              <span className="quote-mark">"</span>

              <div className="testimonial-header">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div className="testimonial-info">
                  <h4>{t.name}</h4>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </div>

              <div className="testimonial-stars stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} style={{ opacity: i < t.rating ? 1 : 0.2 }} />
                ))}
              </div>

              <p className="testimonial-quote">"{t.quote}"</p>

              <div className="testimonial-transformation">
                <div className="transform-stat">
                  <div className="stat-label">Before</div>
                  <div className="stat-value">{t.transformation.before}</div>
                </div>
                <div className="transform-stat">
                  <div className="stat-label">After</div>
                  <div className="stat-value" style={{ color: 'var(--accent-green)' }}>
                    {t.transformation.after}
                  </div>
                </div>
                <div className="transform-stat">
                  <div className="stat-label">Duration</div>
                  <div className="stat-value">{t.transformation.duration}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
