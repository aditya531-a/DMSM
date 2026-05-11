import { useState } from 'react';
import { FaCalendarAlt, FaFire, FaDumbbell } from 'react-icons/fa';
import workouts from '../data/workouts';
import './WorkoutPlans.css';

/**
 * WorkoutPlans — Tabbed workout cards with exercises, goals, progress bars.
 */

const goalColors = {
  'Fat Loss': '#ff2d55',
  'Muscle Gain': '#39ff14',
  'Muscle Tone': '#a855f7',
  'Strength': '#ff6b35',
  'Endurance': '#00d4ff',
  'Power': '#fbbf24',
};

const progressData = {
  beginner: [
    { label: 'Fat Loss', value: 60, color: '#ff2d55' },
    { label: 'Muscle Tone', value: 50, color: '#a855f7' },
    { label: 'Endurance', value: 70, color: '#00d4ff' },
  ],
  intermediate: [
    { label: 'Muscle Gain', value: 75, color: '#39ff14' },
    { label: 'Strength', value: 70, color: '#ff6b35' },
    { label: 'Fat Loss', value: 60, color: '#ff2d55' },
  ],
  advanced: [
    { label: 'Strength', value: 90, color: '#ff6b35' },
    { label: 'Muscle Gain', value: 85, color: '#39ff14' },
    { label: 'Power', value: 80, color: '#fbbf24' },
    { label: 'Endurance', value: 70, color: '#00d4ff' },
  ],
};

const WorkoutPlans = () => {
  const [activeLevel, setActiveLevel] = useState('beginner');
  const plan = workouts.find((w) => w.id === activeLevel);

  return (
    <section className="workouts section-padding" id="workouts">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{ background: 'var(--accent-orange-dim)', color: 'var(--accent-orange)' }}>
            🏋️ Workout Plans
          </div>
          <h2 className="section-title">Structured Training Programs</h2>
          <p className="section-subtitle">
            Choose your level and follow a proven program designed for real results.
          </p>
        </div>

        {/* Level Tabs */}
        <div className="workout-tabs">
          {workouts.map((w) => (
            <button
              key={w.id}
              className={`workout-tab ${activeLevel === w.id ? 'active' : ''}`}
              onClick={() => setActiveLevel(w.id)}
              style={activeLevel === w.id ? { background: w.color, borderColor: w.color } : {}}
            >
              {w.level}
            </button>
          ))}
        </div>

        {plan && (
          <div className="workout-content" key={plan.id}>
            {/* Header */}
            <div className="workout-header">
              <div className="workout-info">
                <h3 style={{ color: plan.color }}>{plan.level} — {plan.subtitle}</h3>
                <p className="workout-subtitle">{plan.split}</p>
                <p className="workout-desc">{plan.description}</p>
              </div>
              <div className="workout-meta">
                <div className="workout-meta-item">
                  <span className="meta-value" style={{ color: plan.color }}>{plan.duration}</span>
                  <span className="meta-label">Duration</span>
                </div>
                <div className="workout-meta-item">
                  <span className="meta-value" style={{ color: plan.color }}>{plan.daysPerWeek}</span>
                  <span className="meta-label">Days/Week</span>
                </div>
                <div className="workout-meta-item">
                  <span className="meta-value" style={{ color: plan.color }}>{plan.restDays}</span>
                  <span className="meta-label">Rest Days</span>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="workout-goals">
              {plan.goals.map((g, i) => (
                <span key={i} className="goal-badge" style={{
                  color: goalColors[g] || plan.color,
                  borderColor: (goalColors[g] || plan.color) + '55',
                  background: (goalColors[g] || plan.color) + '15',
                }}>
                  <FaFire style={{ marginRight: 4 }} /> {g}
                </span>
              ))}
            </div>

            {/* Progress Bars */}
            <div className="workout-progress">
              {progressData[activeLevel]?.map((p, i) => (
                <div className="progress-item" key={i}>
                  <div className="progress-label">
                    <span>{p.label}</span>
                    <span style={{ color: p.color }}>{p.value}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${p.value}%`, background: p.color }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Exercise Days */}
            <div className="workout-days">
              {plan.exercises.map((day, i) => (
                <div className="workout-day" key={i}>
                  <div className="workout-day-header" style={{ background: plan.color + '10' }}>
                    <FaCalendarAlt className="day-icon" style={{ color: plan.color }} />
                    {day.day}
                  </div>
                  <table className="exercises-table">
                    <thead>
                      <tr>
                        <th>Exercise</th>
                        <th>Sets</th>
                        <th>Reps</th>
                        <th>Rest</th>
                      </tr>
                    </thead>
                    <tbody>
                      {day.moves.map((move, j) => (
                        <tr key={j}>
                          <td className="exercise-name">
                            <FaDumbbell style={{ marginRight: 8, color: plan.color, fontSize: '0.75rem' }} />
                            {move.name}
                          </td>
                          <td>{move.sets}</td>
                          <td>{move.reps}</td>
                          <td>{move.rest}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkoutPlans;
