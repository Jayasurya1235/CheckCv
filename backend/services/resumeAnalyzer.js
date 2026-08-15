import { jobProfiles, matchSkills } from '../utils/keywordMatcher.js';
import { calculateScore } from './scoringService.js';

// Job role aliases for auto-detection
const roleAliases = {
  "Frontend Developer": ["frontend developer", "frontend engineer", "front end developer", "front end engineer", "web developer", "ui developer", "client-side developer"],
  "Backend Developer": ["backend developer", "backend engineer", "back end developer", "back end engineer", "server side developer", "backend software engineer"],
  "Full Stack Developer": ["full stack developer", "full stack engineer", "fullstack developer", "fullstack engineer", "full-stack dev"],
  "React Developer": ["react developer", "react engineer", "react js developer", "reactjs developer"],
  "Node.js Developer": ["node.js developer", "node developer", "nodejs developer", "backend node developer"],
  "Software Developer": ["software developer", "software engineer", "application developer", "programmer", "software builder"],
  "Java Developer": ["java developer", "java engineer", "java software developer", "spring developer"],
  "Python Developer": ["python developer", "python engineer", "python software engineer", "django developer"],
  "UI/UX Designer": ["ui/ux designer", "ui designer", "ux designer", "product designer", "user experience designer", "interaction designer"],
  "Data Analyst": ["data analyst", "data analysis", "business intelligence analyst", "bi analyst", "data specialist"],
  "DevOps Engineer": ["devops engineer", "devops specialist", "site reliability engineer", "sre", "cloud engineer", "infrastructure engineer"]
};

/**
 * Extracts the candidate's name based on basic heuristics.
 * Looks at the first few lines of the text, avoiding lines containing emails, URLs, or common words.
 */
function extractName(text) {
  const lines = text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);

  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/;
  const phoneRegex = /\d{3}/;
  const commonLabels = /resume|cv|curriculum|vitae|page|contact|email|phone|address|education|experience|skills/i;

  // Scan the first 5 lines for a candidate name candidate
  for (let i = 0; i < Math.min(5, lines.length); i++) {
    const line = lines[i];
    // Check if it is a reasonable length (2 to 30 characters) and doesn't look like an email/phone/common label
    if (
      line.length >= 3 && 
      line.length <= 35 && 
      !emailRegex.test(line) && 
      !phoneRegex.test(line) && 
      !commonLabels.test(line) &&
      /^[a-zA-Z\s'.]+$/.test(line) // Only letters, spaces, dots, and single quotes
    ) {
      return line;
    }
  }

  return "Candidate";
}

/**
 * Detects the target job position from the resume text.
 * Scans the first 1500 chars (where summaries and job titles reside) first, then scans the entire text.
 */
export function detectTargetPosition(text) {
  const lowerText = text.toLowerCase();
  const firstSection = lowerText.substring(0, 1500);

  // Helper to scan a substring for aliases
  const findRole = (searchArea) => {
    for (const [profileName, aliases] of Object.entries(roleAliases)) {
      for (const alias of aliases) {
        // Look for the exact alias using word boundaries
        const regex = new RegExp('\\b' + alias.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\b', 'i');
        if (regex.test(searchArea)) {
          return profileName;
        }
      }
    }
    return null;
  };

  // 1. Try first section (header, profile, summary)
  let detected = findRole(firstSection);
  if (detected) return detected;

  // 2. Try the whole document
  detected = findRole(lowerText);
  if (detected) return detected;

  return null;
}

/**
 * Analyzes the resume text against the target position.
 */
export function analyzeResume(text, targetPosition = null) {
  // If target position is not specified, attempt auto-detection
  let detectedPosition = targetPosition;
  if (!detectedPosition) {
    detectedPosition = detectTargetPosition(text);
  }

  // If we still can't detect a position, flag it
  if (!detectedPosition) {
    return {
      positionNotDetected: true,
      availablePositions: Object.keys(jobProfiles)
    };
  }

  const profile = jobProfiles[detectedPosition];
  if (!profile) {
    throw new Error(`Unsupported job position: ${detectedPosition}`);
  }

  // Perform skill matching
  const skillAnalysis = matchSkills(text, profile.skills);

  // Calculate scores
  const scoreResult = calculateScore({
    text,
    matchedSkills: skillAnalysis.matched,
    totalSkills: profile.skills.length,
    targetPosition: detectedPosition
  });

  // Extract contact and candidate details
  const candidateName = extractName(text);
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/;
  const phoneRegex = /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/;
  const email = text.match(emailRegex)?.[0] || "";
  const phone = text.match(phoneRegex)?.[0] || "";

  // Generate Strengths
  const strengths = [];
  if (skillAnalysis.matchPercentage >= 70) {
    strengths.push(`Excellent technical alignment with ${detectedPosition} skills.`);
  } else if (skillAnalysis.matchPercentage >= 40) {
    strengths.push(`Good core skill match for a ${detectedPosition} role.`);
  }
  
  const lowerText = text.toLowerCase();
  const actionVerbCount = ["optimized", "implemented", "developed", "designed", "managed", "collaborated", "created", "built", "improved", "led"].filter(v => lowerText.includes(v)).length;
  if (actionVerbCount >= 4) {
    strengths.push("Strong usage of action-oriented verbs to describe achievements.");
  }
  
  if (/(projects|personal projects|portfolio|key projects)/i.test(lowerText)) {
    strengths.push("Demonstrates hands-on experience through project descriptions.");
  }
  if (email && phone) {
    strengths.push("Complete contact information and professional contact details provided.");
  }
  if (strengths.length === 0) {
    strengths.push("Clear presentation of professional experience.");
  }

  // Generate Suggestions
  const suggestions = [];
  if (skillAnalysis.matchPercentage < 50) {
    suggestions.push(`Integrate more core skills relevant to a ${detectedPosition} position into your skills section.`);
  }
  if (skillAnalysis.missing.length > 0) {
    const topMissing = skillAnalysis.missing.slice(0, 3).join(', ');
    suggestions.push(`Consider acquiring or highlighting experience with missing core tools/skills: ${topMissing}.`);
  }
  if (actionVerbCount < 3) {
    suggestions.push("Strengthen your bullet points by beginning them with powerful action verbs (e.g., 'Designed', 'Architected', 'Spearheaded').");
  }
  // Check for quantifiable metrics (e.g., numbers followed by % or $, or verbs like reduced/increased/saved)
  const hasQuantifiable = /\b\d+%\b|\b\d+\s+percent\b|\b\$\d+|\b(reduced|increased|improved|saved|grew)\s+by\s+\d+/i.test(lowerText);
  if (!hasQuantifiable) {
    suggestions.push("Incorporate quantifiable metrics and achievements (e.g., 'boosted user engagement by 20%', 'reduced loading time by 1.5s') rather than just listing responsibilities.");
  }
  if (!/(projects|portfolio)/i.test(lowerText)) {
    suggestions.push("Add a dedicated Projects section to highlight your side-projects or key professional works.");
  }

  // Generate Summary
  let summary = "";
  if (scoreResult.overallScore >= 80) {
    summary = `This resume is an excellent match for a ${detectedPosition} position. The candidate demonstrates deep alignment with required technical competencies like ${skillAnalysis.matched.slice(0, 4).join(', ')}. The resume is well-structured and uses punchy, achievement-oriented descriptions.`;
  } else if (scoreResult.overallScore >= 60) {
    summary = `This resume is a solid match for a ${detectedPosition} position. The candidate has good experience with core skills like ${skillAnalysis.matched.slice(0, 3).join(', ')}, but could improve matching coverage for skills like ${skillAnalysis.missing.slice(0, 2).join(', ')} and add more quantifiable business outcomes.`;
  } else {
    summary = `This resume needs improvement to align with a ${detectedPosition} role. The candidate possesses some relevant skills but has significant gaps in core technical areas. It is recommended to add keyword-rich descriptions, focus on personal projects using the target stack, and restructure for better readability.`;
  }

  return {
    positionNotDetected: false,
    candidateName,
    email,
    phone,
    targetPosition: detectedPosition,
    overallScore: scoreResult.overallScore,
    breakdown: scoreResult.breakdown,
    matchedSkills: skillAnalysis.matched,
    missingSkills: skillAnalysis.missing,
    strengths,
    suggestions,
    summary
  };
}
