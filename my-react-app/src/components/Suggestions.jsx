import './Suggestions.css'

function Suggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0) {
    return (
      <div className="suggestions">
        <h2>Suggestions</h2>
        <p className="empty-state">Upload a resume to get personalized suggestions</p>
      </div>
    )
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return '🔴'
      case 'medium':
        return '🟡'
      case 'low':
        return '🟢'
      default:
        return '💡'
    }
  }

  const getSeverityClass = (severity) => {
    return `severity-${severity}`
  }

  return (
    <div className="suggestions">
      <h2>Recommendations</h2>
      <div className="suggestions-list">
        {suggestions.map((suggestion, index) => (
          <div key={index} className={`suggestion-item ${getSeverityClass(suggestion.severity)}`}>
            <div className="suggestion-header">
              <span className="severity-icon">{getSeverityIcon(suggestion.severity)}</span>
              <h3>{suggestion.title}</h3>
            </div>
            <p className="suggestion-description">{suggestion.description}</p>
            {suggestion.example && (
              <div className="suggestion-example">
                <strong>Example:</strong>
                <p>{suggestion.example}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Suggestions
