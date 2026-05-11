import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import faqs from '../data/faq';
import './FAQ.css';

/**
 * FAQ — Accordion-style expandable questions and answers.
 */
const FAQ = () => {
  const [activeId, setActiveId] = useState(null);

  const toggle = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="faq-section section-padding" id="faq">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-blue-dim)', color: 'var(--accent-blue)' }}>
            ❓ FAQ
          </div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Got questions? We've got answers. Here are the most common ones.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <div key={faq.id} className={`faq-item ${activeId === faq.id ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggle(faq.id)}>
                {faq.question}
                <FaChevronDown className="faq-icon" />
              </button>
              <div className="faq-answer">
                <div className="faq-answer-content">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
