import React from 'react';

export default function Suggestions({ suggestions }) {
  return (
    <div className="section-card">
      <h3 className="section-title">
        <span style={{ fontSize: '1.4rem' }}>💡</span> Suggestions for Improvement
      </h3>
      {suggestions && suggestions.length > 0 ? (
        <ul className="list-items">
          {suggestions.map((suggestion, index) => (
            <li className="list-item suggestion-item" key={index}>
              {suggestion}
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ color: 'var(--success)', fontSize: '0.95rem', fontWeight: '500' }}>
          ✓ Excellent work! No major improvement suggestions needed.
        </p>
      )}
    </div>
  );
}
