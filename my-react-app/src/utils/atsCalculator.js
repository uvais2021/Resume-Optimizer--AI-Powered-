/**
 * Calculate ATS (Applicant Tracking System) score
 * Evaluates resume compatibility with ATS parsers
 */

const atsKeywords = [
  'experience', 'education', 'skills', 'projects', 'certifications',
  'summary', 'objective', 'achievement', 'responsibility', 'result'
]

export const calculateATSScore = (content) => {
  let score = 50 // Start with base score

  // Normalize content
  const contentLower = content.toLowerCase()
  const wordCount = content.trim().split(/\s+/).length

  // Check for proper structure (sections)
  const hasSummary = /summary|objective|about|introduction/.test(contentLower)
  const hasExperience = /experience|employment|work history|professional/.test(contentLower)
  const hasEducation = /education|degree|university|college|school/.test(contentLower)
  const hasSkills = /skills|technical|proficiency|expertise/.test(contentLower)

  if (hasSummary) score += 5
  if (hasExperience) score += 15
  if (hasEducation) score += 10
  if (hasSkills) score += 15

  // Check for keywords
  let keywordCount = 0
  atsKeywords.forEach(keyword => {
    if (contentLower.includes(keyword)) {
      keywordCount++
    }
  })
  score += Math.min(keywordCount * 2, 10)

  // Check formatting (no complex formatting is better for ATS)
  const hasProperLength = wordCount > 200 && wordCount < 2000
  if (hasProperLength) score += 10

  // Check for action verbs
  const actionVerbs = ['achieved', 'managed', 'developed', 'led', 'created', 'implemented', 'improved', 'designed']
  let verbCount = 0
  actionVerbs.forEach(verb => {
    if (contentLower.includes(verb)) {
      verbCount++
    }
  })
  score += Math.min(verbCount * 2, 10)

  // Bonus for quantified achievements
  const hasNumbers = /\d+(%|k|m|million|thousand)/.test(content)
  if (hasNumbers) score += 5

  // Cap score at 100
  return Math.min(score, 100)
}

/**
 * Get ATS analysis details
 */
export const getATSDetails = (content) => {
  const details = {
    keywordMatch: 'Keywords detected',
    formatting: 'Formatting compatible',
    structure: 'Structure optimized'
  }

  const contentLower = content.toLowerCase()

  // Check keyword optimization
  if (!contentLower.includes('experience') && !contentLower.includes('skills')) {
    details.keywordMatch = 'Missing important keywords'
  }

  // Check for overformatting
  const hasExcessiveFormatting = (content.match(/[*_#^~]/g) || []).length > 5
  if (hasExcessiveFormatting) {
    details.formatting = 'Reduce special formatting'
  }

  // Check structure
  const hasSections = /summary|experience|education|skills/.test(contentLower)
  if (!hasSections) {
    details.structure = 'Add clear section headers'
  }

  return details
}
