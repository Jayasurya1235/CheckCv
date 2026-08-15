import React, { useState, useEffect } from 'react';

export default function ScoreCard({ score, targetPosition }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  // Circumference of circle with r=70: 2 * pi * 70 = 439.82
  const r = 70;
  const circumference = 2 * Math.PI * r;
  const strokeDashoffset = circumference - (circumference * animatedScore) / 100;

  useEffect(() => {
    // Count-up animation for numerical value
    let start = 0;
    const end = score;
    if (start === end) {
      setAnimatedScore(end);
      return;
    }

    const duration = 1200; // ms
    const increment = end / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setAnimatedScore(end);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className="score-card-container">
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg className="score-circle-svg" viewBox="0 0 160 160">
          <defs>
            <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <circle 
            className="score-circle-bg" 
            cx="80" 
            cy="80" 
            r={r} 
          />
          <circle 
            className="score-circle-fill" 
            cx="80" 
            cy="80" 
            r={r}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="score-text-overlay">
          <span className="score-number">{animatedScore}</span>
          <span className="score-label">/ 100</span>
        </div>
      </div>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '500' }}>
          Target Position
        </p>
        <h3 style={{ color: 'var(--primary)', marginTop: '4px', fontSize: '1.25rem' }}>
          {targetPosition}
        </h3>
      </div>
    </div>
  );
}
