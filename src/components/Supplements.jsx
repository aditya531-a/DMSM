import { useState, useMemo } from 'react';
import { FaSearch, FaClock, FaStar, FaShoppingCart } from 'react-icons/fa';
import supplements from '../data/supplements';
import './Supplements.css';

/**
 * Supplements — Product cards with category filter & search.
 */

const categories = [
  { key: 'all', label: 'All' },
  { key: 'protein', label: 'Protein' },
  { key: 'creatine', label: 'Creatine' },
  { key: 'pre-workout', label: 'Pre-Workout' },
  { key: 'recovery', label: 'Recovery' },
];

const Supplements = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered & searched products
  const filteredProducts = useMemo(() => {
    return supplements.filter((item) => {
      const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section className="supplements section-padding" id="supplements">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-green-dim)', color: 'var(--accent-green)' }}>
            💪 Supplements
          </div>
          <h2 className="section-title">Premium Supplements</h2>
          <p className="section-subtitle">
            Science-backed, lab-tested supplements to fuel your performance and recovery.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="supplements-controls">
          <div className="supplements-search">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search supplements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="supplement-search"
            />
          </div>
          <div className="supplements-filters">
            {categories.map((cat) => (
              <button
                key={cat.key}
                className={`filter-tab ${activeFilter === cat.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="supplements-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="supplement-card glass-card" key={product.id}
                style={{ '--card-color': product.color }}>
                {/* Top color bar */}
                <style>{`
                  .supplement-card[style*="${product.color}"]::before {
                    background: ${product.color};
                  }
                `}</style>

                {/* Badge */}
                {product.badge && (
                  <span className="supplement-badge" style={{
                    background: product.color + '22',
                    color: product.color,
                    border: `1px solid ${product.color}44`
                  }}>
                    {product.badge}
                  </span>
                )}

                {/* Icon */}
                <div className="supplement-icon" style={{
                  background: product.color + '15',
                  border: `1px solid ${product.color}30`
                }}>
                  {product.image}
                </div>

                {/* Info */}
                <h3 className="supplement-name">{product.name}</h3>
                <p className="supplement-desc">{product.description}</p>

                {/* Benefits */}
                <div className="supplement-benefits">
                  {product.benefits.map((b, i) => (
                    <span key={i} className="supplement-benefit">{b}</span>
                  ))}
                </div>

                {/* Usage Timing */}
                <div className="supplement-usage">
                  <FaClock className="usage-icon" />
                  {product.usage}
                </div>

                {/* Footer */}
                <div className="supplement-footer">
                  <span className="supplement-price" style={{ color: product.color }}>
                    ${product.price}
                  </span>
                  <div className="supplement-rating">
                    <FaStar style={{ color: '#fbbf24' }} />
                    <span className="rating-value">{product.rating}</span>
                    <span className="rating-count">({product.reviews})</span>
                  </div>
                </div>

                {/* Buy Button */}
                <button
                  className="supplement-buy"
                  style={{ background: product.color }}
                >
                  <FaShoppingCart style={{ marginRight: 6 }} />
                  Buy Now
                </button>
              </div>
            ))
          ) : (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <p>No supplements found. Try a different search or filter.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Supplements;
