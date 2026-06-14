import './DownloadResume.css'

function DownloadResume({ analysis, resumeContent }) {
  const generateOptimizedResume = () => {
    let optimized = resumeContent

    // Add ATS-friendly formatting
    const sections = [
      'PROFESSIONAL SUMMARY',
      'TECHNICAL SKILLS',
      'PROFESSIONAL EXPERIENCE',
      'EDUCATION',
      'CERTIFICATIONS'
    ]

    sections.forEach(section => {
      if (!optimized.toLowerCase().includes(section.toLowerCase())) {
        optimized = `${section}\n[Add your ${section.toLowerCase()}]\n\n${optimized}`
      }
    })

    // Add detected skills
    if (analysis.skills && (analysis.skills.technical || analysis.skills.soft)) {
      const allSkills = [
        ...(analysis.skills.technical || []),
        ...(analysis.skills.soft || [])
      ]

      if (allSkills.length > 0) {
        const skillsText = `SKILLS: ${allSkills.join(', ')}\n\n`
        if (!optimized.toLowerCase().includes('skill')) {
          optimized = skillsText + optimized
        }
      }
    }

    return optimized
  }

  const downloadAsText = () => {
    const optimized = generateOptimizedResume()
    const element = document.createElement('a')
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(optimized)}`)
    element.setAttribute('download', 'optimized-resume.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const downloadAsJSON = () => {
    const data = {
      originalContent: resumeContent,
      analysis: analysis,
      generatedAt: new Date().toISOString()
    }
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`
    )
    element.setAttribute('download', 'resume-analysis.json')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="download-resume">
      <h2>Download Optimized Resume</h2>

      <div className="download-stats">
        <div className="stat-item">
          <span className="stat-icon">🎯</span>
          <div>
            <div className="stat-label">ATS Score</div>
            <div className="stat-value">{Math.round(analysis.atsScore)}/100</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">💼</span>
          <div>
            <div className="stat-label">Skills Detected</div>
            <div className="stat-value">
              {(analysis.skills?.technical?.length || 0) +
                (analysis.skills?.soft?.length || 0)}
            </div>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">💡</span>
          <div>
            <div className="stat-label">Suggestions</div>
            <div className="stat-value">{analysis.suggestions?.length || 0}</div>
          </div>
        </div>
      </div>

      <div className="download-options">
        <button className="download-btn download-btn-text" onClick={downloadAsText}>
          <span className="btn-icon">📄</span>
          <span className="btn-text">
            <span className="btn-title">Download as Text</span>
            <span className="btn-desc">Optimized plain text format</span>
          </span>
        </button>

        <button className="download-btn download-btn-json" onClick={downloadAsJSON}>
          <span className="btn-icon">📊</span>
          <span className="btn-text">
            <span className="btn-title">Download Analysis</span>
            <span className="btn-desc">Full analysis in JSON format</span>
          </span>
        </button>
      </div>

      <div className="optimization-tips">
        <h3>📋 Optimization Tips</h3>
        <ul>
          <li>✓ Use action verbs like "achieved", "managed", "developed"</li>
          <li>✓ Include quantifiable results (numbers, percentages, metrics)</li>
          <li>✓ Tailor your skills to match the job description</li>
          <li>✓ Keep resume to 1-2 pages maximum</li>
          <li>✓ Use standard fonts for ATS compatibility</li>
          <li>✓ Avoid complex formatting and special characters</li>
        </ul>
      </div>
    </div>
  )
}

export default DownloadResume
