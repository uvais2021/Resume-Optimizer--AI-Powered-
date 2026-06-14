import './SkillAnalysis.css'

function SkillAnalysis({ skills }) {
  if (!skills || skills.length === 0) {
    return (
      <div className="skill-analysis">
        <h2>Skills Analysis</h2>
        <p className="empty-state">Upload a resume to analyze skills</p>
      </div>
    )
  }

  return (
    <div className="skill-analysis">
      <h2>Skills Analysis</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-header">
              <h3>{skill.category}</h3>
              <span className="skill-count">{skill.items.length}</span>
            </div>
            <div className="skill-items">
              {skill.items.map((item, itemIndex) => (
                <span key={itemIndex} className="skill-badge">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="skills-summary">
        <h3>Skill Summary</h3>
        <div className="summary-stats">
          <div className="stat">
            <span className="stat-label">Total Skills</span>
            <span className="stat-value">
              {skills.reduce((acc, skill) => acc + skill.items.length, 0)}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">Categories</span>
            <span className="stat-value">{skills.length}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkillAnalysis
