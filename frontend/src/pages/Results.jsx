import React from 'react';
import ScoreCard from '../components/ScoreCard';
import ScoreBreakdown from '../components/ScoreBreakdown';
import Strengths from '../components/Strengths';
import MissingSkills from '../components/MissingSkills';
import Suggestions from '../components/Suggestions';

export default function Results({ data, onReset }) {
  if (!data) return null;

  const {
    candidateName,
    targetPosition,
    overallScore,
    breakdown,
    matchedSkills,
    missingSkills,
    strengths,
    suggestions,
    summary
  } = data;

  return (
    <div className="glass-card dashboard-card" style={{ animation: 'fadeIn 0.6s ease-out' }}>
      <div className="dashboard-header">
        <div>
          <h1 className="candidate-name">{candidateName || 'Candidate'}</h1>
          <span className="target-badge">{targetPosition}</span>
        </div>
        <button className="secondary-btn" onClick={onReset}>
          ← Check Another
        </button>
      </div>

      <div className="dashboard-grid">
        <ScoreCard score={overallScore} targetPosition={targetPosition} />
        <ScoreBreakdown breakdown={breakdown} />
      </div>

      <div className="section-card" style={{ marginTop: '30px' }}>
        <h3 className="section-title">
          <span style={{ fontSize: '1.4rem' }}>📝</span> Resume Summary
        </h3>
        <p className="summary-text">{summary}</p>
      </div>

      <div className="dashboard-grid" style={{ marginTop: '0px' }}>
        <Strengths strengths={strengths} />
        <MissingSkills matchedSkills={matchedSkills} missingSkills={missingSkills} />
      </div>

      <Suggestions suggestions={suggestions} />

      <div className="dash-actions">
        <button className="action-btn" onClick={onReset} style={{ marginTop: '20px' }}>
          Analyze Another Resume
        </button>
      </div>
    </div>
  );
}
