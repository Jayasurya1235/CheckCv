import fs from 'fs';
import path from 'path';
import pdf from 'pdf-parse';
import mammoth from 'mammoth';

/**
 * Parses the resume file and extracts text based on its extension.
 * Supports PDF and DOCX files.
 * @param {string} filePath - Absolute path to the file.
 * @returns {Promise<{text: string}>}
 */
export async function parseResume(filePath) {
  const ext = path.extname(filePath).toLowerCase();

  if (!fs.existsSync(filePath)) {
    throw new Error('File does not exist on disk.');
  }

  let text = '';

  if (ext === '.pdf') {
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdf(dataBuffer);
    text = pdfData.text || '';
  } else if (ext === '.docx') {
    const docData = await mammoth.extractRawText({ path: filePath });
    text = docData.value || '';
  } else {
    throw new Error('Unsupported file format. Only PDF and DOCX are allowed.');
  }

  // Basic validation on extracted content
  text = text.trim();
  if (!text) {
    throw new Error('The resume file appears to be empty or cannot be read (e.g., scanned/encrypted).');
  }

  return { text };
}
