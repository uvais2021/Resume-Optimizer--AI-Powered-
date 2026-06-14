import { useState, useEffect } from 'react'
import './JobDescriptionComparison.css'

function JobDescriptionComparison({ jobDescription, resumeSkills, onUpdate }) {
  const [description, setDescription] = useState(jobDescription || '')
  const [matchedSkills, setMatchedSkills] = useState([])
  const [missingSkills, setMissingSkills] = useState([])

  useEffect(() => {
    if (description && resumeSkills) {
      analyzeJobMatch()
    }
  }, [description, resumeSkills])

  const analyzeJobMatch = () => {
    const jobKeywords = description.toLowerCase().split(/\W+/).filter(w => w.length > 2)
    const resumeSkillsLower = resumeSkills.map(s => s.toLowerCase())

    const matched = jobKeywords.filter(keyword =>
      resumeSkillsLower.some(skill => skill.includes(keyword) || keyword.includes(skill))
    )

    const missing = jobKeywords.filter(keyword =>
      !resumeSkillsLower.some(skill => skill.includes(keyword) || keyword.includes(skill))
    )

    setMatchedSkills([...new Set(matched)])
    setMissingSkills([...new Set(missing)])

    onUpdate({
      matched: [...new Set(matched)],
      missing: [...new Set(missing)],
      matchPercentage: (matched.length / jobKeywords.length) * 100
    })
  }

  return (
    <div className="job-comparison">
      <h2>Job Description Matching</h2>

      <div className="job-input-section">
        <label htmlFor="job-desc">Paste Job Description:</label>
        <textarea
          id="job-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Paste the job description here..."
          rows="6"
        />
      </div>

      {(matchedSkills.length > 0 || missingSkills.length > 0) && (
        <div className="comparison-results">
          <div className="match-percentage">
            <div className="percentage-circle">
              <span className="percentage-value">
                {Math.round((matchedSkills.length / (matchedSkills.length + missingSkills.length)) * 100)}%
              </span>
              <span className="percentage-label">Match</span>
            </div>
          </div>

          <div className="skills-comparison">
            <div className="skill-group">
              <h3>✓ Matched Skills ({matchedSkills.length})</h3>
              <div className="skill-badges">
                {matchedSkills.map((skill, idx) => (
                  <span key={idx} className="skill-badge matched">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3>✗ Missing Skills ({missingSkills.length})</h3>
              <div className="skill-badges">
                {missingSkills.slice(0, 10).map((skill, idx) => (
                  <span key={idx} className="skill-badge missing">
                    {skill}
                  </span>
                ))}
              </div>
              {missingSkills.length > 10 && (
                <p className="more-skills">+{missingSkills.length - 10} more</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default JobDescriptionComparison
