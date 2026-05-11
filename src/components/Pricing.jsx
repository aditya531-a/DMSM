import { FaCheck, FaTimes, FaBolt, FaCrown, FaRocket } from 'react-icons/fa';
import './Pricing.css';

/**
 * Pricing — Three-tier pricing cards with feature comparison.
 */

const plans = [
  {
    name: 'Basic Plan',
    icon: <FaBolt />,
    price: 19,
    color: '#00d4ff',
    popular: false,
    features: [
      { text: 'Access to workout plans', included: true },
      { text: 'Supplement guides', included: true },
      { text: 'BMI & nutrition calculator', included: true },
      { text: 'Community forum access', included: true },
      { text: 'Diet consultation', included: false },
      { text: '1-on-1 trainer support', included: false },
      { text: 'Custom meal plans', included: false },
      { text: 'Weekly check-ins', included: false },
    ],
  },
  {
    name: 'Pro Plan',
    icon: <FaCrown />,
    price: 39,
    color: '#39ff14',
    popular: true,
    features: [
      { text: 'Everything in Basic', included: true },
      { text: 'Advanced workout programs', included: true },
      { text: 'Diet consultation (2x/month)', included: true },
      { text: 'Progress tracking dashboard', included: true },
      { text: 'Video exercise library', included: true },
      { text: 'Supplement discount (10%)', included: true },
      { text: '1-on-1 trainer support', included: false },
      { text: 'Custom meal plans', included: false },
    ],
  },
  {
    name: 'Premium Plan',
    icon: <FaRocket />,
    price: 59,
    color: '#ff6b35',
    popular: false,
    features: [
      { text: 'Everything in Pro', included: true },
      { text: '1-on-1 personal trainer', included: true },
      { text: 'Custom workout programming', included: true },
      { text: 'Personalized meal plans', included: true },
      { text: 'Weekly video check-ins', included: true },
      { text: 'Priority support 24/7', included: true },
      { text: 'Supplement discount (20%)', included: true },
      { text: 'Exclusive masterclasses', included: true },
    ],
  },
];

const Pricing = () => {
  return (
    <section className="pricing section-padding" id="pricing">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)' }}>
            💎 Pricing
          </div>
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-subtitle">
            Invest in your health with a plan that fits your goals and budget.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`pricing-card glass-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Popular</div>}

              <div className="pricing-icon" style={{
                background: plan.color + '15',
                color: plan.color,
                border: `1px solid ${plan.color}30`,
              }}>
                {plan.icon}
              </div>

              <h3 className="pricing-plan-name">{plan.name}</h3>

              <div className="pricing-price">
                <span className="price-currency" style={{ color: plan.color }}>$</span>
                <span className="price-value" style={{ color: plan.color }}>{plan.price}</span>
                <span className="price-period">/month</span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((f, j) => (
                  <li key={j} className={f.included ? '' : 'excluded-feature'}>
                    {f.included
                      ? <FaCheck className="feature-icon included" />
                      : <FaTimes className="feature-icon excluded" />
                    }
                    {f.text}
                  </li>
                ))}
              </ul>

              <button className="pricing-btn" style={plan.popular ? {
                background: plan.color,
                color: '#0a0a0f',
                border: 'none',
              } : {
                background: 'transparent',
                color: plan.color,
                border: `1px solid ${plan.color}`,
              }}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
