import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Results from './pages/Results';
import Loading from './components/Loading';
import { analyzeResume } from './services/api';

export default function App() {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  
  // Handlers for manual position auto-detect fallback
  const [positionNotDetected, setPositionNotDetected] = useState(false);
  const [availablePositions, setAvailablePositions] = useState([]);
  const [selectedPositionOverride, setSelectedPositionOverride] = useState('');

  const handleAnalyze = async (overrideRole = null, isCancel = false) => {
    if (isCancel) {
      setPositionNotDetected(false);
      setAvailablePositions([]);
      setSelectedPositionOverride('');
      setError(null);
      return;
    }

    if (!file) {
      setError('Please upload a resume file first.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const roleToSend = overrideRole || selectedPositionOverride || null;
      const response = await analyzeResume(file, roleToSend);

      if (response.positionNotDetected) {
        setPositionNotDetected(true);
        setAvailablePositions(response.availablePositions || []);
      } else {
        setResults(response.data);
        setPositionNotDetected(false);
        setAvailablePositions([]);
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.message || 'An error occurred during resume analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResults(null);
    setError(null);
    setPositionNotDetected(false);
    setAvailablePositions([]);
    setSelectedPositionOverride('');
  };

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        {isAnalyzing ? (
          <div className="glass-card" style={{ maxWidth: '500px' }}>
            <Loading />
          </div>
        ) : results ? (
          <Results data={results} onReset={handleReset} />
        ) : (
          <Home 
            file={file}
            setFile={setFile}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
            error={error}
            setError={setError}
            positionNotDetected={positionNotDetected}
            availablePositions={availablePositions}
            setSelectedPositionOverride={setSelectedPositionOverride}
          />
        )}
      </main>
    </div>
  );
}
