import './ErrorMessage.css'

function ErrorMessage({ message, onDismiss }) {
  return (
    <div className="error-message">
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <div className="error-text">
          <h3>Analysis Error</h3>
          <p>{message}</p>
        </div>
        <button className="error-close" onClick={onDismiss}>✕</button>
      </div>
    </div>
  )
}

export default ErrorMessage
