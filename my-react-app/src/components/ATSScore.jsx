import './ATSScore.css'

function ATSScore({ score, details }) {
  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981'
    if (score >= 60) return '#f59e0b'
    return '#ef4444'
  }

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    return 'Needs Improvement'
  }

  return (
    <div className="ats-score">
      <h2>ATS Score</h2>
      <div className="score-circle">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" className="score-background" />
          <circle
            cx="50"
            cy="50"
            r="45"
            className="score-progress"
            style={{
              strokeDashoffset: 282.7 * (1 - score / 100),
              stroke: getScoreColor(score)
            }}
          />
        </svg>
        <div className="score-text">
          <span className="score-number">{Math.round(score)}</span>
          <span className="score-label">{getScoreLabel(score)}</span>
        </div>
      </div>

      {details && (
        <div className="score-details">
          <h3>ATS Analysis</h3>
          <ul>
            <li>
              <span className="detail-icon">✓</span>
              <span>{details.keywordMatch || 'Keywords detected'}</span>
            </li>
            <li>
              <span className="detail-icon">✓</span>
              <span>{details.formatting || 'Formatting compatible'}</span>
            </li>
            <li>
              <span className="detail-icon">✓</span>
              <span>{details.structure || 'Structure optimized'}</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default ATSScore
