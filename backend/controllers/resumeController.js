import fs from 'fs';
import { parseResume } from '../services/resumeParser.js';
import { analyzeResume } from '../services/resumeAnalyzer.js';

/**
 * Controller to handle resume upload and analysis
 */
export async function analyze(req, res) {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No file uploaded. Please upload a PDF or DOCX resume.'
    });
  }

  const filePath = req.file.path;
  const { targetPosition } = req.body;

  try {
    // 1. Extract text from the resume
    const { text } = await parseResume(filePath);

    // 2. Perform analysis (passes custom target position if specified by user)
    const analysisResult = analyzeResume(text, targetPosition);

    if (analysisResult.positionNotDetected) {
      return res.status(200).json({
        success: true,
        positionNotDetected: true,
        availablePositions: analysisResult.availablePositions,
        message: 'Target position could not be confidently detected from the resume.'
      });
    }

    // 3. Return successful response with data
    return res.status(200).json({
      success: true,
      data: analysisResult
    });

  } catch (error) {
    console.error('Error in resume analysis:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'An error occurred while parsing or analyzing the resume.'
    });
  } finally {
    // 4. Always clean up the temporary uploaded file
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (cleanupError) {
      console.error('Failed to delete temporary file:', cleanupError);
    }
  }
}
