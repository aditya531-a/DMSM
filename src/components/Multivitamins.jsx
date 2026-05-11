import { FaCheck, FaCapsules } from 'react-icons/fa';
import multivitamins from '../data/multivitamins';
import './Multivitamins.css';

/**
 * Multivitamins — Health supplement cards with benefits and usage info.
 */
const Multivitamins = () => {
  return (
    <section className="multivitamins section-padding" id="multivitamins">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-purple-dim)', color: 'var(--accent-purple)' }}>
            💊 Multivitamins
          </div>
          <h2 className="section-title">Essential Vitamins & Minerals</h2>
          <p className="section-subtitle">
            Fill nutritional gaps and optimize your health with our curated vitamin selection.
          </p>
        </div>

        {/* Grid */}
        <div className="multivitamins-grid">
          {multivitamins.map((vitamin) => (
            <div className="vitamin-card glass-card" key={vitamin.id}
              style={{ '--card-accent': vitamin.color }}>
              <style>{`
                .vitamin-card[style*="${vitamin.color}"]::after {
                  background: ${vitamin.color};
                }
              `}</style>

              <div className="vitamin-icon" style={{
                background: vitamin.color + '15',
                border: `1px solid ${vitamin.color}30`
              }}>
                {vitamin.icon}
              </div>

              <h3 className="vitamin-name">{vitamin.name}</h3>
              <p className="vitamin-purpose">{vitamin.purpose}</p>

              <ul className="vitamin-benefits">
                {vitamin.benefits.map((benefit, i) => (
                  <li key={i}>
                    <FaCheck className="check-icon" style={{ color: vitamin.color }} />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="vitamin-usage">
                <FaCapsules style={{ color: vitamin.color }} />
                {vitamin.dailyUsage}
              </div>

              <div className="vitamin-price" style={{ color: vitamin.color }}>
                ${vitamin.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Multivitamins;
