import React from 'react';

export default function MissingSkills({ matchedSkills, missingSkills }) {
  return (
    <div className="section-card">
      <h3 className="section-title">
        <span style={{ fontSize: '1.4rem' }}>🛠️</span> Skills Analysis
      </h3>
      
      {missingSkills && missingSkills.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--danger)', fontWeight: '600', marginBottom: '8px' }}>
            Missing / Recommended Skills
          </h4>
          <div className="skills-badge-container">
            {missingSkills.map((skill, index) => (
              <span className="skill-badge missing" key={index}>
                • {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {matchedSkills && matchedSkills.length > 0 ? (
        <div>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--success)', fontWeight: '600', marginBottom: '8px' }}>
            Matched Skills
          </h4>
          <div className="skills-badge-container">
            {matchedSkills.map((skill, index) => (
              <span className="skill-badge" key={index} style={{ borderColor: '#d1fae5', color: '#065f46', background: '#ecfdf5' }}>
                ✓ {skill}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>
          No matching skills detected. Review your skills section styling and keywords.
        </p>
      )}
    </div>
  );
}
