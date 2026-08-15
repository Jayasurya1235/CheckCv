import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <div className="logo-icon">✓</div>
        <span>ResumeScore</span>
      </div>
      <div>
        <button 
          className="secondary-btn" 
          onClick={() => window.open('https://github.com', '_blank')}
        >
          Documentation
        </button>
      </div>
    </nav>
  );
}
