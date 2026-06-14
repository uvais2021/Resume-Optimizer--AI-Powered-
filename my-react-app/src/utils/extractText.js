/**
 * Extract text from resume content
 * Analyzes resume text and extracts key information
 */

export const extractText = (content) => {
  if (!content) return ''
  
  // Remove extra whitespace and normalize
  const text = content
    .replace(/\s+/g, ' ')
    .trim()
  
  return text
}

/**
 * Extract email from resume content
 */
export const extractEmail = (content) => {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  const match = content.match(emailRegex)
  return match ? match[0] : null
}

/**
 * Extract phone number from resume content
 */
export const extractPhone = (content) => {
  const phoneRegex = /(\+?1[-.\s]?)?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}/
  const match = content.match(phoneRegex)
  return match ? match[0] : null
}

/**
 * Count words in resume
 */
export const countWords = (content) => {
  const words = content.trim().split(/\s+/)
  return words.length
}

/**
 * Split content into sections
 */
export const extractSections = (content) => {
  const sections = {}
  const sectionNames = ['EXPERIENCE', 'EDUCATION', 'SKILLS', 'CERTIFICATIONS', 'PROJECTS', 'SUMMARY']
  
  sectionNames.forEach(section => {
    const regex = new RegExp(`${section}[:\s]+(.*?)(?=(?:${sectionNames.join('|')})[:\s]|$)`, 'is')
    const match = content.match(regex)
    if (match) {
      sections[section.toLowerCase()] = match[1].trim()
    }
  })
  
  return sections
}
