import React, { useState, useEffect } from 'react';

export default function ScoreBreakdown({ breakdown }) {
  const [widths, setWidths] = useState({
    keywordMatch: 0,
    skillsMatch: 0,
    experienceMatch: 0,
    resumeStructure: 0,
    jobRelevance: 0
  });

  // Map raw points from the backend into 100% percentages
  const percentages = {
    keywordMatch: Math.round((breakdown.keywordMatch / 25) * 100),
    skillsMatch: Math.round((breakdown.skillsMatch / 25) * 100),
    experienceMatch: Math.round((breakdown.experienceMatch / 20) * 100),
    resumeStructure: Math.round((breakdown.resumeStructure / 15) * 100),
    jobRelevance: Math.round((breakdown.jobRelevance / 15) * 100)
  };

  useEffect(() => {
    // Trigger transition animation
    const timer = setTimeout(() => {
      setWidths(percentages);
    }, 100);

    return () => clearTimeout(timer);
  }, [breakdown]);

  const items = [
    { key: 'keywordMatch', label: 'Keyword Match', value: percentages.keywordMatch },
    { key: 'skillsMatch', label: 'Skills Match', value: percentages.skillsMatch },
    { key: 'experienceMatch', label: 'Experience Match', value: percentages.experienceMatch },
    { key: 'resumeStructure', label: 'Resume Structure', value: percentages.resumeStructure },
    { key: 'jobRelevance', label: 'Job Relevance', value: percentages.jobRelevance }
  ];

  return (
    <div className="breakdown-container">
      <h3 style={{ marginBottom: '10px', fontSize: '1.1rem', color: 'var(--text-main)' }}>Score Breakdown</h3>
      {items.map(item => (
        <div className="breakdown-item" key={item.key}>
          <div className="breakdown-info">
            <span className="breakdown-name">{item.label}</span>
            <span className="breakdown-value">{item.value}%</span>
          </div>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${widths[item.key]}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
