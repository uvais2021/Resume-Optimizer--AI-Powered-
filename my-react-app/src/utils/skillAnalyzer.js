/**
 * Analyze skills in resume content
 * Identifies technical and soft skills
 */
const technicalSkillsDatabase = [
  // Programming Languages
  'JavaScript', 'Python', 'Java', 'C#', 'C++', 'TypeScript', 'PHP', 'Ruby', 'Go', 'Rust',
  'React', 'Vue', 'Angular', 'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'ASP.NET',
  'HTML', 'CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'AWS', 'Azure', 'GCP',
  'Git', 'Docker', 'Kubernetes', 'Linux', 'Windows',
  'Machine Learning', 'AI', 'Data Science', 'TensorFlow', 'PyTorch',
  'REST API', 'GraphQL', 'Microservices', 'DevOps', 'CI/CD','Agile', 'Scrum', 'Jira', 'Trello','Figma', 'Adobe Creative Suite', 'UI/UX Design','Salesforce', 'SAP', 'Oracle', 'CRM', 'ERP',
  'Financial Analysis', 'Accounting', 'Excel', 'Power BI', 'Tableau', 'Data Visualization',
  'Project Management', 'PMP', 'Prince2', 'Kanban', 'Lean', 'Six Sigma', 'Risk Management', 'Budgeting', 'Resource Allocation','Customer Service', 'Technical Support', 'Help Desk', 'Troubleshooting', 'ITIL',
  'Marketing', 'SEO', 'Content Creation', 'Social Media', 'Google Analytics', 'Email Marketing', 'Copywriting', 'Brand Management', 'Market Research', 'Business Analysis', 'Requirements Gathering', 'Process Improvement', 'Stakeholder Management', 'Change Management', 'Business Intelligence', 'Data Analysis', 'Financial Modeling', 'Investment Analysis', 'Legal Research', 'Contract Management', 'Compliance', 'Regulatory Affairs'
  ,'Healthcare', 'Patient Care', 'Medical Terminology', 'EMR', 'EHR', 'HIPAA', 'Clinical Research', 'Pharmaceuticals', 'Nursing', 'Surgery', 'Diagnostics', 'Education', 'Curriculum Development', 'Instructional Design', 'E-Learning', 'Classroom Management', 'Special Education', 'Educational Technology'
  ,'Languages', 'English', 'Spanish', 'French', 'German', 'Chinese', 'Japanese', 'Korean', 'Arabic', 'Portuguese', 'Russian', 'Italian', 'Hindi', 'Bilingual', 'Multilingual'
]

const softSkillsDatabase = [
  'Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Time Management',
  'Creativity', 'Critical Thinking', 'Project Management', 'Negotiation',
  'Presentation', 'Collaboration', 'Adaptability', 'Decision Making'
]

// Escapes special regex characters so skills like "C++", "C#", ".NET" don't break RegExp
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const analyzeSkills = (content) => {
  const skills = {
    technical: [],
    soft: [],
    other: []
  }

  const contentLower = content.toLowerCase()

  // Extract technical skills
  technicalSkillsDatabase.forEach(skill => {
    const escaped = escapeRegex(skill.toLowerCase())
    const regex = new RegExp(`\\b${escaped}\\b`, 'i')
    if (regex.test(contentLower)) {
      skills.technical.push(skill)
    }
  })

  // Extract soft skills
  softSkillsDatabase.forEach(skill => {
    const escaped = escapeRegex(skill.toLowerCase())
    const regex = new RegExp(`\\b${escaped}\\b`, 'i')
    if (regex.test(contentLower)) {
      skills.soft.push(skill)
    }
  })

  return skills
}

/**
 * Get skill categories for display
 */
export const getSkillCategories = (skills) => {
  const categories = []

  if (skills.technical.length > 0) {
    categories.push({
      category: 'Technical Skills',
      items: [...new Set(skills.technical)]
    })
  }

  if (skills.soft.length > 0) {
    categories.push({
      category: 'Soft Skills',
      items: [...new Set(skills.soft)]
    })
  }

  if (skills.other.length > 0) {
    categories.push({
      category: 'Other Skills',
      items: [...new Set(skills.other)]
    })
  }

  return categories
}



