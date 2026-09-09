const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

/**
 * Sends a resume file to the backend Express server for scoring and analysis.
 * Optionally sends a manual targetPosition override.
 * @param {File} file - The uploaded PDF or DOCX file object.
 * @param {string|null} targetPosition - Optional user-selected job role.
 * @returns {Promise<Object>} The API response JSON payload.
 */
export async function analyzeResume(file, targetPosition = null) {
  const formData = new FormData();
  formData.append("resume", file);

  if (targetPosition) {
    formData.append("targetPosition", targetPosition);
  }

  try {
    const response = await fetch(`${API_URL}/api/resume/analyze`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || `Server returned error status: ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error("API service error:", error);
    throw new Error(
      error.message ||
        "Failed to connect to the analysis server. Please make sure the backend is running.",
    );
  }
}
