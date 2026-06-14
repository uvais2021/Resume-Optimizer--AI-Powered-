/**
 * Utility to compare resume with job description
 */

export const compareResumeWithJob = (resumeContent, jobDescription) => {
  const extractKeywords = (text) => {
    return text
      .toLowerCase()
      .split(/\W+/)
      .filter(word => word.length > 3)
      .filter((word, index, arr) => arr.indexOf(word) === index)
  }

  const resumeKeywords = extractKeywords(resumeContent)
  const jobKeywords = extractKeywords(jobDescription)

  const matched = jobKeywords.filter(keyword =>
    resumeKeywords.some(rk => rk.includes(keyword) || keyword.includes(rk))
  )

  const missing = jobKeywords.filter(keyword =>
    !resumeKeywords.some(rk => rk.includes(keyword) || keyword.includes(rk))
  )

  const matchPercentage = (matched.length / jobKeywords.length) * 100

  return {
    matched,
    missing,
    matchPercentage: Math.round(matchPercentage),
    totalJobKeywords: jobKeywords.length,
    matchedCount: matched.length,
    missingCount: missing.length
  }
}

/**
 * Generate recommendations based on job comparison
 */
export const generateJobMatchRecommendations = (comparison) => {
  const recommendations = []

  if (comparison.matchPercentage < 50) {
    recommendations.push({
      title: 'Add Missing Keywords',
      description: `Your resume matches only ${comparison.matchPercentage}% of job requirements. Consider adding the missing skills and keywords.`,
      severity: 'high',
      example: `Include terms like: ${comparison.missing.slice(0, 3).join(', ')}`
    })
  } else if (comparison.matchPercentage < 75) {
    recommendations.push({
      title: 'Improve Keyword Coverage',
      description: 'You match most requirements, but could strengthen your resume further.',
      severity: 'medium',
      example: `Consider highlighting: ${comparison.missing.slice(0, 3).join(', ')}`
    })
  }

  if (comparison.missingCount > 0) {
    recommendations.push({
      title: 'Add More Technical Details',
      description: `${comparison.missingCount} important keywords from the job description are missing.`,
      severity: 'medium',
      example: 'Review the job description and incorporate relevant terms into your experience section.'
    })
  }

  return recommendations
}

/**
 * Calculate match score improvement suggestions
 */
export const getMatchImprovementSuggestions = (comparison) => {
  const suggestions = []

  if (comparison.matchPercentage < 100) {
    const topMissing = comparison.missing.slice(0, 5)
    suggestions.push({
      title: `Add Top Missing Skills (${topMissing.length} items)`,
      items: topMissing,
      priority: 'high'
    })
  }

  return suggestions
}
