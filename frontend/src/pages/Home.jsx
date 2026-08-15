import React, { useState } from 'react';
import ResumeUploader from '../components/ResumeUploader';

export default function Home({ 
  file, 
  setFile, 
  onAnalyze, 
  isAnalyzing, 
  error, 
  setError,
  positionNotDetected,
  availablePositions,
  setSelectedPositionOverride
}) {
  const [selectedRole, setSelectedRole] = useState('');

  const handleManualAnalyze = () => {
    if (!selectedRole) {
      setError('Please select a target position to continue.');
      return;
    }
    setError(null);
    setSelectedPositionOverride(selectedRole);
    onAnalyze(selectedRole);
  };

  return (
    <div className="glass-card" style={{ animation: 'fadeIn 0.5s ease-out' }}>
      {!positionNotDetected ? (
        <>
          <h1 className="hero-title">Resume Score Checker</h1>
          <p className="hero-subtitle">
            Check how strong your resume is for your target job position. Get instant feedback on skills, keyword match, and formatting quality.
          </p>
          <ResumeUploader 
            file={file}
            setFile={setFile}
            onAnalyze={() => onAnalyze(null)}
            isAnalyzing={isAnalyzing}
            error={error}
            setError={setError}
          />
        </>
      ) : (
        <div className="fallback-role-container">
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
          <h2 className="fallback-title">Target Position Undetected</h2>
          <p className="fallback-description">
            We couldn't confidently identify your target job role from the resume text. 
            Please select your desired position manually so we can analyze it accurately:
          </p>

          <div className="select-wrapper">
            <select 
              className="role-select"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              disabled={isAnalyzing}
            >
              <option value="" disabled>-- Select Job Position --</option>
              {availablePositions.map((pos) => (
                <option key={pos} value={pos}>{pos}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="error-alert" style={{ marginBottom: '20px' }}>
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '20px' }}>
            <button 
              className="secondary-btn" 
              onClick={() => {
                // Cancel fallback and clear
                onAnalyze(null, true); 
              }}
              disabled={isAnalyzing}
            >
              Go Back
            </button>
            <button 
              className="action-btn"
              style={{ marginTop: 0, width: 'auto', padding: '12px 24px' }}
              onClick={handleManualAnalyze}
              disabled={!selectedRole || isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Resume'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
