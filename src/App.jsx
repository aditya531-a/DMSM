import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Supplements from './components/Supplements';
import Multivitamins from './components/Multivitamins';
import WorkoutPlans from './components/WorkoutPlans';
import BMICalculator from './components/BMICalculator';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';
import Modal from './components/Modal';

/**
 * App — Main application component.
 * Assembles all sections, manages theme state, and provides workout tips modal.
 */
function App() {
  // Dark/light theme toggle with localStorage persistence
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('fitfuel-theme') || 'dark';
  });

  // Workout tips modal
  const [showTips, setShowTips] = useState(false);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('fitfuel-theme', theme);
  }, [theme]);

  // Simulate loading screen
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Loading screen
  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0f',
        gap: '20px',
      }}>
        <div style={{
          fontSize: '2.5rem',
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 900,
          background: 'linear-gradient(135deg, #39ff14, #00d4ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          FitFuel
        </div>
        <div className="loading-spinner" />
      </div>
    );
  }

  return (
    <div className="app">
      {/* Navigation */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Hero Section */}
      <Hero />

      {/* Supplements */}
      <ScrollReveal>
        <Supplements />
      </ScrollReveal>

      {/* Multivitamins */}
      <ScrollReveal>
        <Multivitamins />
      </ScrollReveal>

      {/* Workout Plans */}
      <ScrollReveal>
        <WorkoutPlans />
      </ScrollReveal>

      {/* Workout Tips Button (floating) */}
      <button
        onClick={() => setShowTips(true)}
        style={{
          position: 'fixed',
          bottom: 24,
          left: 24,
          zIndex: 100,
          padding: '10px 18px',
          borderRadius: '9999px',
          background: 'linear-gradient(135deg, #ff6b35, #ff2d55)',
          color: '#fff',
          fontWeight: 600,
          fontSize: '0.85rem',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(255, 107, 53, 0.3)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
        onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; }}
        aria-label="Workout tips"
      >
        💡 Workout Tips
      </button>

      {/* BMI Calculator */}
      <ScrollReveal>
        <BMICalculator />
      </ScrollReveal>

      {/* Pricing */}
      <ScrollReveal>
        <Pricing />
      </ScrollReveal>

      {/* Testimonials */}
      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>

      {/* FAQ */}
      <ScrollReveal>
        <FAQ />
      </ScrollReveal>

      {/* Contact */}
      <ScrollReveal>
        <Contact />
      </ScrollReveal>

      {/* Footer */}
      <Footer />

      {/* Workout Tips Modal */}
      <Modal
        isOpen={showTips}
        onClose={() => setShowTips(false)}
        title="🏋️ Quick Workout Tips"
      >
        <p>Follow these evidence-based tips to maximize your training results:</p>

        <h4>🔥 Before Your Workout</h4>
        <ul>
          <li>Eat a light meal 1–2 hours before training</li>
          <li>Stay hydrated — drink 500ml water 30 min before</li>
          <li>Do 5–10 min of dynamic warm-up</li>
          <li>Set clear goals for each session</li>
        </ul>

        <h4>💪 During Your Workout</h4>
        <ul>
          <li>Focus on mind-muscle connection</li>
          <li>Progressive overload — increase weight or reps weekly</li>
          <li>Rest 60–90s between sets for hypertrophy</li>
          <li>Keep workouts under 60–75 minutes</li>
        </ul>

        <h4>🧊 After Your Workout</h4>
        <ul>
          <li>Consume protein within 30–60 min post-workout</li>
          <li>Stretch major muscle groups for 5–10 min</li>
          <li>Get 7–9 hours of quality sleep</li>
          <li>Track your workouts to measure progress</li>
        </ul>

        <h4>📋 General Tips</h4>
        <ul>
          <li>Consistency beats intensity — show up every day</li>
          <li>Never skip legs. Ever.</li>
          <li>Deload every 4–6 weeks to prevent burnout</li>
          <li>Nutrition is 80% of the game — eat clean!</li>
        </ul>
      </Modal>
    </div>
  );
}

export default App;
