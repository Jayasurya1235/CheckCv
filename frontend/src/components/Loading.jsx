import React, { useState, useEffect } from 'react';

export default function Loading() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    'Extracting resume content',
    'Checking skills',
    'Analyzing experience',
    'Calculating score'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 450); // Progressively move through steps every 450ms

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <h2 className="loading-title">Analyzing your resume...</h2>
      <div className="loading-steps">
        {steps.map((step, index) => {
          let stepClass = 'loading-step';
          if (index === activeStep) {
            stepClass += ' active';
          } else if (index < activeStep) {
            stepClass += ' completed';
          }
          return (
            <div className={stepClass} key={index}>
              {step}
            </div>
          );
        })}
      </div>
    </div>
  );
}
