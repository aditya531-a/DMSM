import { useState, useEffect, useRef } from 'react';
import { FaArrowRight, FaPlay } from 'react-icons/fa';
import heroBanner from '../assets/hero-banner.png';
import './Hero.css';

/**
 * Hero — Full-viewport banner with motivational heading,
 * CTA buttons, and animated counter stats.
 */

// Animated counter hook
const useCounter = (target, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const increment = target / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [count, ref];
};

const Hero = () => {
  const [members, membersRef] = useCounter(15000, 2500);
  const [products, productsRef] = useCounter(200, 2000);
  const [trainers, trainersRef] = useCounter(50, 1500);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Background */}
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${heroBanner})` }}
      />
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="pulse-dot" />
          #1 Fitness & Nutrition Platform
        </div>

        <h1 className="hero-title">
          Fuel Your Body,{' '}
          <span className="highlight">Crush Your Goals</span>
        </h1>

        <p className="hero-subtitle">
          Premium supplements, science-backed workout plans, and personalized
          nutrition guidance — everything you need to build the body you deserve.
        </p>

        <div className="hero-cta">
          <button
            className="btn btn-primary"
            onClick={() => scrollTo('supplements')}
          >
            Explore Supplements <FaArrowRight />
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => scrollTo('workouts')}
          >
            <FaPlay /> Start Workout
          </button>
        </div>

        {/* Animated Stats */}
        <div className="hero-stats">
          <div className="hero-stat" ref={membersRef}>
            <div className="hero-stat-value">{members.toLocaleString()}+</div>
            <div className="hero-stat-label">Active Members</div>
          </div>
          <div className="hero-stat" ref={productsRef}>
            <div className="hero-stat-value">{products}+</div>
            <div className="hero-stat-label">Products</div>
          </div>
          <div className="hero-stat" ref={trainersRef}>
            <div className="hero-stat-value">{trainers}+</div>
            <div className="hero-stat-label">Expert Trainers</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll">
        <div className="hero-scroll-mouse" />
        <span className="hero-scroll-text">Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
