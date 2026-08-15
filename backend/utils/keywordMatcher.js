// Configurable Job Profiles and Skill Database
export const jobProfiles = {
  "Frontend Developer": {
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "TypeScript",
      "Git",
      "REST API",
      "Responsive Design",
      "Tailwind CSS",
      "Redux",
      "Webpack",
      "Vite",
      "Next.js",
      "Jest"
    ]
  },
  "Backend Developer": {
    skills: [
      "Node.js",
      "Express",
      "JavaScript",
      "REST API",
      "SQL",
      "MongoDB",
      "Git",
      "Docker",
      "AWS",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "Python",
      "Java"
    ]
  },
  "Full Stack Developer": {
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "SQL",
      "MongoDB",
      "Git",
      "TypeScript",
      "REST API",
      "GraphQL",
      "Docker"
    ]
  },
  "React Developer": {
    skills: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "TypeScript",
      "Redux",
      "Hooks",
      "React Router",
      "Next.js",
      "Git",
      "REST API"
    ]
  },
  "Node.js Developer": {
    skills: [
      "Node.js",
      "Express",
      "JavaScript",
      "SQL",
      "MongoDB",
      "REST API",
      "Git",
      "Docker",
      "Redis",
      "TypeScript",
      "NPM"
    ]
  },
  "Software Developer": {
    skills: [
      "Java",
      "Python",
      "C++",
      "C#",
      "SQL",
      "Git",
      "Data Structures",
      "Algorithms",
      "OOP",
      "Software Engineering"
    ]
  },
  "Java Developer": {
    skills: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "SQL",
      "Git",
      "Maven",
      "REST API",
      "Microservices",
      "Docker"
    ]
  },
  "Python Developer": {
    skills: [
      "Python",
      "Django",
      "Flask",
      "SQL",
      "Git",
      "Pandas",
      "NumPy",
      "REST API",
      "Docker",
      "Machine Learning"
    ]
  },
  "UI/UX Designer": {
    skills: [
      "Figma",
      "Sketch",
      "Adobe XD",
      "User Research",
      "Wireframing",
      "Prototyping",
      "UI Design",
      "UX Design",
      "User Journeys"
    ]
  },
  "Data Analyst": {
    skills: [
      "SQL",
      "Python",
      "Excel",
      "Tableau",
      "Power BI",
      "R",
      "Data Visualization",
      "Data Cleaning",
      "Statistics"
    ]
  },
  "DevOps Engineer": {
    skills: [
      "Docker",
      "Kubernetes",
      "AWS",
      "CI/CD",
      "Jenkins",
      "Git",
      "Terraform",
      "Linux",
      "Ansible",
      "Nginx"
    ]
  }
};

/**
 * Escapes regex special characters.
 */
function escapeRegex(string) {
  return string.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
}

/**
 * Utility to clean whitespace in text.
 */
export function cleanText(text) {
  return text ? text.replace(/\s+/g, ' ').trim() : '';
}

/**
 * Matches a list of skills against the resume text.
 * Uses exact word boundary checks for short words (<=3 chars) to avoid false matches.
 */
export function matchSkills(text, skills) {
  const cleanResumeText = cleanText(text).toLowerCase();
  const matched = [];
  const missing = [];

  for (const skill of skills) {
    const skillLower = skill.toLowerCase();
    let isMatch = false;

    // Special cases or short skills
    if (skillLower === 'c++') {
      // Check for c++ surrounded by non-alphanumeric chars or boundaries
      const regex = /(?:^|[^a-zA-Z0-9])c\+\+(?:$|[^a-zA-Z0-9])/i;
      isMatch = regex.test(cleanResumeText);
    } else if (skillLower === '.net') {
      const regex = /(?:^|[^a-zA-Z0-9])\.net(?:$|[^a-zA-Z0-9])/i;
      isMatch = regex.test(cleanResumeText);
    } else if (skill.length <= 3) {
      // Word boundaries for short words like "R", "Go", "Git", "SQL", "AWS"
      const escaped = escapeRegex(skill);
      const regex = new RegExp('\\b' + escaped + '\\b', 'i');
      isMatch = regex.test(cleanResumeText);
    } else {
      // Substring check for longer words (e.g. "Responsive Design" in "Responsive Designing")
      isMatch = cleanResumeText.includes(skillLower);
    }

    if (isMatch) {
      matched.push(skill);
    } else {
      missing.push(skill);
    }
  }

  const matchPercentage = skills.length > 0 ? Math.round((matched.length / skills.length) * 100) : 0;

  return {
    matched,
    missing,
    matchPercentage
  };
}
