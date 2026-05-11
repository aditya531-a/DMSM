import { useState } from 'react';
import { FaCalculator, FaWeight, FaRulerVertical } from 'react-icons/fa';
import './BMICalculator.css';

/**
 * BMICalculator — Interactive BMI calculator with metric/imperial toggle,
 * animated result display, and health suggestion.
 */
const BMICalculator = () => {
  const [unit, setUnit] = useState('metric');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return;

    let bmi;
    if (unit === 'metric') {
      bmi = w / Math.pow(h / 100, 2);
    } else {
      bmi = (703 * w) / Math.pow(h, 2);
    }
    bmi = Math.round(bmi * 10) / 10;

    let category, color, suggestion;
    if (bmi < 18.5) {
      category = 'Underweight';
      color = '#00d4ff';
      suggestion = 'Consider increasing your caloric intake with nutrient-dense foods. Focus on strength training and protein-rich meals to build healthy mass.';
    } else if (bmi < 25) {
      category = 'Normal Weight';
      color = '#39ff14';
      suggestion = 'Great job! You\'re in a healthy range. Maintain your current lifestyle with regular exercise and balanced nutrition.';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = '#ff6b35';
      suggestion = 'Consider adding more cardio and reducing processed foods. A moderate caloric deficit with strength training can help reach a healthier weight.';
    } else {
      category = 'Obese';
      color = '#ff2d55';
      suggestion = 'We recommend consulting a healthcare professional. Start with low-impact exercises and focus on a sustainable nutrition plan.';
    }

    const scalePos = Math.min(Math.max(((bmi - 15) / 25) * 100, 0), 100);
    setResult({ bmi, category, color, suggestion, scalePos });
  };

  return (
    <section className="bmi-calculator section-padding" id="bmi">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-blue-dim)', color: 'var(--accent-blue)' }}>
            ⚖️ BMI Calculator
          </div>
          <h2 className="section-title">Check Your Body Mass Index</h2>
          <p className="section-subtitle">
            Get a quick health snapshot and personalized fitness suggestions.
          </p>
        </div>

        <div className="bmi-wrapper">
          {/* Input Form */}
          <div className="bmi-form glass-card">
            <h3>Calculate Your BMI</h3>
            <p>Enter your measurements below</p>

            <div className="bmi-unit-toggle">
              <button className={`unit-btn ${unit === 'metric' ? 'active' : ''}`}
                onClick={() => { setUnit('metric'); setHeight(''); setWeight(''); setResult(null); }}>
                Metric (cm/kg)
              </button>
              <button className={`unit-btn ${unit === 'imperial' ? 'active' : ''}`}
                onClick={() => { setUnit('imperial'); setHeight(''); setWeight(''); setResult(null); }}>
                Imperial (in/lbs)
              </button>
            </div>

            <div className="bmi-input-group">
              <label><FaRulerVertical style={{ marginRight: 6 }} />
                Height ({unit === 'metric' ? 'cm' : 'inches'})
              </label>
              <input
                type="number"
                placeholder={unit === 'metric' ? 'e.g. 175' : 'e.g. 69'}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                id="bmi-height"
              />
            </div>

            <div className="bmi-input-group">
              <label><FaWeight style={{ marginRight: 6 }} />
                Weight ({unit === 'metric' ? 'kg' : 'lbs'})
              </label>
              <input
                type="number"
                placeholder={unit === 'metric' ? 'e.g. 75' : 'e.g. 165'}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                id="bmi-weight"
              />
            </div>

            <button className="btn btn-primary bmi-calculate-btn" onClick={calculate}>
              <FaCalculator /> Calculate BMI
            </button>
          </div>

          {/* Result */}
          <div className="bmi-result glass-card">
            {result ? (
              <>
                <div className="bmi-value-circle" style={{
                  borderColor: result.color,
                  background: result.color + '10',
                }}>
                  <span className="bmi-number" style={{ color: result.color }}>{result.bmi}</span>
                  <span className="bmi-label">BMI</span>
                </div>
                <div className="bmi-category" style={{ color: result.color }}>
                  {result.category}
                </div>
                <p className="bmi-suggestion">{result.suggestion}</p>

                <div className="bmi-scale">
                  <div className="bmi-scale-bar">
                    <div className="bmi-scale-indicator" style={{
                      left: `${result.scalePos}%`,
                      borderColor: result.color,
                    }} />
                  </div>
                  <div className="bmi-scale-labels">
                    <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="bmi-result-placeholder">
                <div className="placeholder-icon">⚖️</div>
                <p>Enter your height and weight to calculate your BMI</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
