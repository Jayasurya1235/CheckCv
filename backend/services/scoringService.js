import { cleanText } from '../utils/keywordMatcher.js';

// Action verbs and professional terms for Keyword Match
const actionVerbs = [
  "optimized", "implemented", "developed", "designed", "managed", 
  "collaborated", "created", "built", "improved", "led", 
  "delivered", "coordinated", "analyzed", "architected", "refactored"
];

const professionalTerms = [
  "agile", "scrum", "git", "ci/cd", "rest", 
  "api", "database", "testing", "cloud", "security", 
  "performance", "scalability", "documentation"
];

// Experience terms per target position
const roleExperienceTerms = {
  "Frontend Developer": ["frontend", "client-side", "user interface", "web developer", "react developer", "ui developer", "responsive", "spa"],
  "Backend Developer": ["backend", "server-side", "api development", "database design", "microservices", "node developer", "backend engineer", "system architect"],
  "Full Stack Developer": ["full stack", "fullstack", "end-to-end", "web application", "frontend and backend", "software engineer", "dev stack"],
  "React Developer": ["react", "redux", "frontend developer", "spa", "javascript developer", "ui developer", "hooks", "next.js"],
  "Node.js Developer": ["node", "express", "backend developer", "npm", "server", "api design", "javascript engineer"],
  "Software Developer": ["software developer", "software engineer", "application developer", "coding", "algorithms", "data structures", "system architecture"],
  "Java Developer": ["java", "spring boot", "spring", "microservices", "enterprise application", "jee", "backend developer"],
  "Python Developer": ["python", "django", "flask", "scripting", "backend developer", "data science", "automation"],
  "UI/UX Designer": ["ui/ux", "user interface", "user experience", "figma", "wireframe", "prototype", "interaction design", "product design"],
  "Data Analyst": ["data analyst", "analytics", "business intelligence", "tableau", "power bi", "sql", "reporting", "data visualization"],
  "DevOps Engineer": ["devops", "ci/cd", "infrastructure", "cloud", "aws", "kubernetes", "docker", "pipeline", "sysadmin"]
};

/**
 * Calculates the resume score breakdown and overall score.
 * Max score: 100 points
 * - Skills Match: 25 points
 * - Keyword Match: 25 points
 * - Experience Match: 20 points
 * - Resume Structure: 15 points
 * - Job Relevance: 15 points
 */
export function calculateScore({ text, matchedSkills, totalSkills, targetPosition }) {
  const lowerText = text.toLowerCase();

  // 1. Skills Match (Max 25 pts)
  let skillsMatch = 0;
  if (totalSkills > 0) {
    skillsMatch = Math.round((matchedSkills.length / totalSkills) * 25);
  }

  // 2. Keyword Match (Max 25 pts)
  // Check for presence of action verbs and professional terms
  const allKeywords = [...actionVerbs, ...professionalTerms];
  let matchedKeywordsCount = 0;
  for (const keyword of allKeywords) {
    if (lowerText.includes(keyword)) {
      matchedKeywordsCount++;
    }
  }
  // Map matched keywords to a scale of 25 (assume 10 keywords matched is a perfect score)
  const keywordMatch = Math.min(25, Math.round((matchedKeywordsCount / 10) * 25));

  // 3. Experience Match (Max 20 pts)
  // Check for terms related to experience in this specific role
  const expTerms = roleExperienceTerms[targetPosition] || ["experience", "projects", "employment"];
  let matchedExpCount = 0;
  for (const term of expTerms) {
    if (lowerText.includes(term)) {
      matchedExpCount++;
    }
  }
  // Calculate experience score (at least 4 matching terms gives max score)
  let experienceMatch = 5; // base score if at least some text is there
  if (matchedExpCount >= 4) experienceMatch = 20;
  else if (matchedExpCount >= 2) experienceMatch = 15;
  else if (matchedExpCount >= 1) experienceMatch = 10;

  // 4. Resume Structure (Max 15 pts)
  let resumeStructure = 0;
  
  // A. Contact Information (Email and Phone/Socials) - 3 pts
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/;
  const phoneRegex = /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;
  const hasEmail = emailRegex.test(text);
  const hasPhone = phoneRegex.test(text);
  if (hasEmail || hasPhone) {
    resumeStructure += (hasEmail && hasPhone) ? 3 : 1.5;
  }

  // B. Summary / Profile / Objective - 2 pts
  const summaryRegex = /(summary|objective|profile|about me|professional overview)/i;
  if (summaryRegex.test(lowerText)) {
    resumeStructure += 2;
  }

  // C. Skills section - 3 pts
  const skillsSectionRegex = /(skills|technologies|technical expertise|core competencies|tools)/i;
  if (skillsSectionRegex.test(lowerText)) {
    resumeStructure += 3;
  }

  // D. Experience section - 3 pts
  const expSectionRegex = /(experience|employment|work history|professional background|career)/i;
  if (expSectionRegex.test(lowerText)) {
    resumeStructure += 3;
  }

  // E. Education section - 2 pts
  const eduSectionRegex = /(education|academic|university|degree|credentials)/i;
  if (eduSectionRegex.test(lowerText)) {
    resumeStructure += 2;
  }

  // F. Projects section - 2 pts
  const projSectionRegex = /(projects|personal projects|portfolio|key projects)/i;
  if (projSectionRegex.test(lowerText)) {
    resumeStructure += 2;
  }

  // Ensure structure is rounded
  resumeStructure = Math.round(resumeStructure);

  // 5. Job Relevance (Max 15 pts)
  // Overall density: how frequently profile skills are mentioned in the text
  let skillOccurrences = 0;
  for (const skill of matchedSkills) {
    const escapedSkill = skill.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(escapedSkill, 'gi');
    const matches = text.match(regex);
    if (matches) {
      skillOccurrences += matches.length;
    }
  }

  let jobRelevance = 0;
  if (skillOccurrences >= 8) jobRelevance = 15;
  else if (skillOccurrences >= 5) jobRelevance = 12;
  else if (skillOccurrences >= 3) jobRelevance = 8;
  else if (skillOccurrences >= 1) jobRelevance = 4;

  // Add overall score (clamped between 0 and 100)
  const overallScore = Math.min(100, skillsMatch + keywordMatch + experienceMatch + resumeStructure + jobRelevance);

  return {
    overallScore,
    breakdown: {
      keywordMatch,
      skillsMatch,
      experienceMatch,
      resumeStructure,
      jobRelevance
    }
  };
}
