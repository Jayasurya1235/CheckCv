# Resume Score Checker Web Application

An elegant, modern, and production-ready **Resume Score Checker** that parses PDF and DOCX resumes, extracts content, matches skills against configurable job profiles, calculates a transparent score, and provides rich feedback through a premium dashboard.

---

## Key Features
- **PDF & DOCX Parsing:** Extracts clean text from uploaded document formats.
- **Auto Position Detection:** Dynamically scans the summary, objective, and experiences to identify the candidate's target job role.
- **Manual Override Fallback:** If the role cannot be identified, the interface prompts the user to select their desired role and re-submits analysis.
- **Rule-Based Scoring Engine (0-100):** Uses a transparent and explainable weighted formula:
  - **Skills Match** (25 points)
  - **Keyword Match** (25 points)
  - **Experience Match** (20 points)
  - **Resume Structure** (15 points)
  - **Job Relevance** (15 points)
- **Strengths & Suggestions:** Dynamically generates custom suggestions (e.g. missing sections, lack of action verbs, lack of quantifiable metrics) and highlights candidate strengths.
- **Security & Privacy:** Uploaded files are processed strictly in-memory or as temporary local files, which are immediately and permanently deleted after analysis. No database or tracking is used.
- **AI-Ready Modular Structure:** Configured so that the rule-based analyzer can be swapped out for an AI/LLM (e.g., Gemini API) without changing the REST API structure or frontend components.

---

## Tech Stack
- **Frontend:** React.js, Vite, Vanilla CSS (designed with modern glassmorphism, Outfit Google Fonts, custom CSS variables, and fluid transitions).
- **Backend:** Node.js, Express.js.
- **Key Libraries:**
  - `multer` (multipart/form-data upload parsing and validation)
  - `pdf-parse` (binary PDF text extraction)
  - `mammoth` (DOCX raw text parser)
  - `helmet` (HTTP headers security)
  - `cors` (cross-origin resource sharing configuration)
  - `dotenv` (environment variables management)

---

## Project Structure
```
resume-score-checker/
│
├── backend/
│   ├── controllers/
│   │   └── resumeController.js     # Orchestrates parsing, analysis & temp file cleanup
│   ├── routes/
│   │   └── resumeRoutes.js         # Configures Multer upload rules (PDF/DOCX, max 5MB)
│   ├── services/
│   │   ├── resumeParser.js         # Text extraction using pdf-parse and mammoth
│   │   ├── resumeAnalyzer.js       # Auto-detects job title and generates feedback lists
│   │   └── scoringService.js       # Calculates the overall and breakdown scores
│   ├── uploads/                    # Folder created automatically for temp files
│   ├── utils/
│   │   └── keywordMatcher.js       # Configurable database of 11 job roles and skills
│   ├── .env                        # Backend environment configuration
│   ├── package.json
│   └── server.js                   # Server entry point (CORS, Helmet, Error Handling)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx          # Header navigation
│   │   │   ├── ResumeUploader.jsx  # Drag-and-drop zone and validation alerts
│   │   │   ├── ScoreCard.jsx       # SVG-glowing score circle with count-up animation
│   │   │   ├── ScoreBreakdown.jsx  # Progress bars animating from 0% on load
│   │   │   ├── Strengths.jsx       # Checklist of advantages
│   │   │   ├── MissingSkills.jsx   # Pill cloud showing matched and missing skills
│   │   │   ├── Suggestions.jsx     # Numbered lists of improvements
│   │   │   └── Loading.jsx         # Pipeline-step simulator during analysis
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Landing / Upload view + fallback role dropdown
│   │   │   └── Results.jsx         # Full metrics dashboard
│   │   ├── services/
│   │   │   └── api.js              # REST client for backend calls
│   │   ├── App.jsx                 # Routing views and core application states
│   │   ├── index.css               # Global glassmorphism styling and style variables
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

---

## Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (Node Package Manager)

### Step 1: Clone or Open the Directory
Open a terminal in the root directory `resume-score-checker/`.

### Step 2: Configure Environment Variables

Create or review `.env` in the `backend/` directory:
```env
PORT=5000
CLIENT_URL=http://localhost:5173
```

---

### Step 3: Run the Backend

Navigate to the `backend/` folder, install packages, and start the development server:
```bash
cd backend
npm install
npm run dev
```
The backend server will run on `http://localhost:5000` with hot-reloading active.

---

### Step 4: Run the Frontend

In a separate terminal, navigate to the `frontend/` folder, install packages, and start Vite:
```bash
cd frontend
npm install
npm run dev
```
Open your browser and navigate to `http://localhost:5173/`.

---

## API Documentation

### 1. Health Check
Checks if the backend server is running.
- **Endpoint:** `GET /api/health`
- **Response (200 OK):**
```json
{
  "status": "ok",
  "message": "Resume Score Checker API is healthy"
}
```

### 2. Resume Analysis
Uploads and analyzes a resume.
- **Endpoint:** `POST /api/resume/analyze`
- **Request Type:** `multipart/form-data`
- **Request Body Fields:**
  - `resume`: File binary (PDF or DOCX, maximum 5MB)
  - `targetPosition`: String (Optional. Overrides position auto-detection with a selected role name, e.g. `"Frontend Developer"`)

- **Response - Success (200 OK):**
```json
{
  "success": true,
  "data": {
    "candidateName": "Jaya Surya",
    "targetPosition": "Frontend Developer",
    "overallScore": 95,
    "breakdown": {
      "keywordMatch": 25,
      "skillsMatch": 25,
      "experienceMatch": 15,
      "resumeStructure": 15,
      "jobRelevance": 15
    },
    "matchedSkills": [
      "HTML", "CSS", "JavaScript", "React", "TypeScript", "Git", "REST API", "Responsive Design", "Tailwind CSS", "Redux", "Webpack", "Vite", "Next.js", "Jest"
    ],
    "missingSkills": [],
    "strengths": [
      "Excellent technical alignment with Frontend Developer skills.",
      "Strong usage of action-oriented verbs to describe achievements.",
      "Demonstrates hands-on experience through project descriptions.",
      "Complete contact information and professional contact details provided."
    ],
    "suggestions": [
      "Incorporate quantifiable metrics and achievements (e.g., 'boosted user engagement by 20%', 'reduced loading time by 1.5s') rather than just listing responsibilities."
    ],
    "summary": "This resume is an excellent match for a Frontend Developer position. The candidate demonstrates deep alignment with required technical competencies like HTML, CSS, JavaScript, React. The resume is well-structured and uses punchy, achievement-oriented descriptions."
  }
}
```

- **Response - Fallback Selection Trigger (200 OK):**
```json
{
  "success": true,
  "positionNotDetected": true,
  "availablePositions": [
    "Frontend Developer", "Backend Developer", "Full Stack Developer", "React Developer", "Node.js Developer", "Software Developer", "Java Developer", "Python Developer", "UI/UX Designer", "Data Analyst", "DevOps Engineer"
  ],
  "message": "Target position could not be confidently detected from the resume."
}
```

- **Response - Validation Error (400 Bad Request):**
```json
{
  "success": false,
  "message": "Invalid file type. Only PDF and DOCX files are allowed."
}
```

---

## Future AI Integration Design
To transition from the current rule-based keyword matching model to an AI-driven LLM analyzer (such as using the Google Gemini API):
1. Keep the frontend components, API service, Express controller, and `resumeParser.js` completely identical.
2. In `backend/services/resumeAnalyzer.js`, update the `analyzeResume` function to invoke the Gemini API instead of checking local regex match lists.
3. Pass the extracted resume text and desired target position to the LLM model using a structured system prompt, demanding it output the exact JSON structure defined in our API docs.
4. Return that JSON directly through the Express controller.
