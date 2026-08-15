import React from 'react';

export default function Strengths({ strengths }) {
  return (
    <div className="section-card">
      <h3 className="section-title">
        <span style={{ fontSize: '1.4rem' }}>💪</span> Strengths
      </h3>
      {strengths && strengths.length > 0 ? (
        <ul className="list-items">
          {strengths.map((strength, index) => (
            <li className="list-item strength-item" key={index}>
              {strength}
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          No specific strengths detected. Restructure your content to highlight achievements.
        </p>
      )}
    </div>
  );
}
