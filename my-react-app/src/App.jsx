import { useState } from 'react'
import './App.css'
import ResumeUpload from './components/ResumeUpload'
import ATSScore from './components/ATSScore'
import SkillAnalysis from './components/SkillAnalysis'
import Suggestions from './components/Suggestions'
import { extractText } from './utils/extractText'
import { analyzeSkills, getSkillCategories } from './utils/skillAnalyzer'
import { calculateATSScore, getATSDetails } from './utils/atsCalculator'

function App() {
  const [resumeData, setResumeData] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleResumeUpload = (data) => {
    setLoading(true)

    setTimeout(() => {
      const content = data.content
      const text = extractText(content)
      const skills = analyzeSkills(content)
      const atsScore = calculateATSScore(content)
      const atsDetails = getATSDetails(content)
      const skillCategories = getSkillCategories(skills)

      const suggestions = generateSuggestions(content, atsScore, skills)

      setResumeData({
        fileName: data.fileName,
        content: text
      })

      setAnalysis({
        atsScore,
        atsDetails,
        skills: skillCategories,
        suggestions
      })

      setLoading(false)
    }, 1000)
  }

  const generateSuggestions = (content, atsScore, skills) => {
    const suggestions = []

    if (atsScore < 70) {
      suggestions.push({
        title: 'Improve ATS Compatibility',
        description: 'Add more standard resume sections and keywords that ATS systems recognize',
        severity: 'high',
        example: 'Add sections like "PROFESSIONAL SUMMARY", "WORK EXPERIENCE", "EDUCATION", "SKILLS"'
      })
    }

    if (!content.toLowerCase().includes('achievement') && !content.toLowerCase().includes('result')) {
      suggestions.push({
        title: 'Add Quantifiable Achievements',
        description: 'Include numbers and metrics to demonstrate impact',
        severity: 'medium',
        example: '"Increased sales by 25%" instead of "Increased sales"'
      })
    }

    if (skills.technical.length < 3) {
      suggestions.push({
        title: 'Add More Technical Skills',
        description: 'Include relevant technical skills for your industry',
        severity: 'medium',
        example: 'Add programming languages, software, tools, or technologies you know'
      })
    }

    const wordCount = content.trim().split(/\s+/).length
    if (wordCount < 200) {
      suggestions.push({
        title: 'Expand Resume Content',
        description: 'Your resume might be too brief for some opportunities',
        severity: 'low',
        example: 'Add more details about your accomplishments and responsibilities'
      })
    } else if (wordCount > 2000) {
      suggestions.push({
        title: 'Reduce Resume Length',
        description: 'Your resume is too long and may not be fully read by recruiters',
        severity: 'medium',
        example: 'Keep resume to 1-2 pages, focus on most relevant experience'
      })
    }

    if (!content.match(/\d+(%|k|m|million|thousand|\$)/)) {
      suggestions.push({
        title: 'Use Metrics and Numbers',
        description: 'Quantify your accomplishments with specific numbers',
        severity: 'low',
        example: '"Managed team of 5" or "Achieved 15% efficiency improvement"'
      })
    }

    return suggestions
  }
// 
  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">📄 Resume Optimizer</div>
          <ul className="nav-menu">
            <li><a href="#features" className="nav-link">Features</a></li>
            <li><a href="#try-now" className="nav-link">Try Now</a></li>
            <li><a href="#how-it-works" className="nav-link">How It Works</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Optimize Your Resume with AI</h1>
          <p className="hero-subtitle">
            Get intelligent suggestions to improve your resume and land your dream job
          </p>
          <div className="hero-buttons">
            <a href="#try-now" className="btn btn-primary">Upload Resume</a>
            <button className="btn btn-secondary">See Demo</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">📊</div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <h2>Powerful Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3>AI-Powered Analysis</h3>
            <p>Advanced AI analyzes your resume for clarity, impact, and keywords</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>ATS Optimization</h3>
            <p>Ensure your resume passes Applicant Tracking Systems</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Content Suggestions</h3>
            <p>Get personalized recommendations to strengthen your achievements</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💼</div>
            <h3>Industry Matching</h3>
            <p>Tailor your resume for specific industries and roles</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📧</div>
            <h3>Email & Export</h3>
            <p>Download optimized resume in multiple formats</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Real-time Updates</h3>
            <p>See improvements instantly as you edit</p>
          </div>
        </div>
      </section>

      {/* Try Now / Dashboard Section */}
      <section id="try-now" className="try-now-section">
        <h2>Try Resume Optimizer Now</h2>
        <p>Upload your resume and get instant AI-powered analysis</p>
        
        <div className="dashboard-wrapper">
          {!resumeData ? (
            <ResumeUpload onUpload={handleResumeUpload} />
          ) : (
            <>
              <div className="analysis-header">
                <h3>Analysis Results: {resumeData.fileName}</h3>
                <button className="btn-new-upload" onClick={() => {
                  setResumeData(null)
                  setAnalysis(null)
                }}>
                  Upload Another Resume
                </button>
              </div>

              {loading ? (
                <div className="loading">
                  <span className="spinner"></span>
                  <p>Analyzing your resume...</p>
                </div>
              ) : analysis ? (
                <div className="analysis-grid">
                  <div className="analysis-column">
                    <ATSScore score={analysis.atsScore} details={analysis.atsDetails} />
                    <SkillAnalysis skills={analysis.skills} />
                  </div>
                  <div className="analysis-column">
                    <Suggestions suggestions={analysis.suggestions} />
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Upload Your Resume</h3>
            <p>Upload your resume in PDF, DOC, or DOCX format</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>AI Analysis</h3>
            <p>Our AI analyzes and scores your resume</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Get Recommendations</h3>
            <p>Receive actionable suggestions for improvement</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Download & Apply</h3>
            <p>Download your optimized resume and apply</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Optimize Your Resume?</h2>
        <p>Join thousands of job seekers who have improved their chances with Resume Optimizer</p>
        <a href="#try-now" className="btn btn-primary btn-large">Get Started Free</a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Resume Optimizer. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
                
