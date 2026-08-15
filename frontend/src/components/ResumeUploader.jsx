import React, { useState, useRef } from 'react';

export default function ResumeUploader({ file, setFile, onAnalyze, isAnalyzing, error, setError }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const allowedExtensions = ['.pdf', '.docx'];
  const maxSizeBytes = 5 * 1024 * 1024; // 5MB

  const validateAndSetFile = (selectedFile) => {
    setError(null);
    if (!selectedFile) return;

    const fileExt = selectedFile.name.substring(selectedFile.name.lastIndexOf('.')).toLowerCase();
    
    if (!allowedExtensions.includes(fileExt)) {
      setError('Unsupported file type. Please upload a PDF or DOCX file.');
      setFile(null);
      return;
    }

    if (selectedFile.size > maxSizeBytes) {
      setError('File is too large. Maximum file size is 5MB.');
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="uploader-container">
      <div 
        className={`upload-zone ${isDragOver ? 'dragover' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          className="file-input" 
          accept=".pdf,.docx"
          onChange={handleFileChange}
          disabled={isAnalyzing}
        />
        <div className="upload-icon">📄</div>
        <h3 className="upload-text">Drag & drop your resume here</h3>
        <p className="upload-subtext">or click to browse from files</p>
        <p className="upload-subtext" style={{ marginTop: '8px', fontSize: '0.75rem' }}>
          Supported: PDF, DOCX (Max 5MB)
        </p>
      </div>

      {error && (
        <div className="error-alert">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {file && (
        <div className="selected-file-card">
          <div className="file-info">
            <span className="file-icon">
              {file.name.endsWith('.pdf') ? '📕' : '📘'}
            </span>
            <div>
              <div className="file-name" title={file.name}>{file.name}</div>
              <div className="file-size">{formatFileSize(file.size)}</div>
            </div>
          </div>
          <button 
            type="button" 
            className="remove-file-btn" 
            onClick={removeFile}
            disabled={isAnalyzing}
            title="Remove file"
          >
            ✕
          </button>
        </div>
      )}

      <button 
        className="action-btn"
        onClick={onAnalyze}
        disabled={!file || isAnalyzing}
      >
        {isAnalyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
      </button>
    </div>
  );
}
