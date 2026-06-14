import { useState } from 'react'
import ResumeUpload from '../components/ResumeUpload'
import ATSScore from '../components/ATSScore'
import SkillAnalysis from '../components/SkillAnalysis'
import Suggestions from '../components/Suggestions'
import JobDescriptionComparison from '../components/JobDescriptionComparison'
import DownloadResume from '../components/DownloadResume'
import ErrorMessage from '../components/ErrorMessage'
import { extractText } from '../utils/extractText'
import { getSkillCategories } from '../utils/skillAnalyzer'
import { analyzeResumeWithAI, generateSuggestionsWithAI } from '../services/openaiService'
import './Dashboard.css'

function Dashboard() {
  const [resumeData, setResumeData] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [jobComparison, setJobComparison] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleResumeUpload = async (data) => {
    setLoading(true)
    setError(null)

    try {
      const content = data.content
      const text = extractText(content)

      // Use OpenAI to analyze the resume
      const aiAnalysis = await analyzeResumeWithAI(content)
      
      // Get skill categories
      const skillCategories = getSkillCategories(aiAnalysis.skills)

      // Generate additional suggestions with AI
      const additionalSuggestions = await generateSuggestionsWithAI(
        content,
        aiAnalysis.atsScore,
        aiAnalysis.skills
      )

      setResumeData({
        fileName: data.fileName,
        content: text
      })

      setAnalysis({
        atsScore: aiAnalysis.atsScore,
        atsDetails: aiAnalysis.atsDetails,
        skills: skillCategories,
        suggestions: additionalSuggestions || aiAnalysis.suggestions
      })

      setLoading(false)
    } catch (error) {
      console.error('Error analyzing resume:', error)
      const errorMessage = error.message || 'Error analyzing resume. Please try again.'
      setError(errorMessage)
      setLoading(false)
    }
  }

  const handleJobComparison = (comparison) => {
    setJobComparison(comparison)
  }

  const getAllSkills = () => {
    if (!analysis || !analysis.skills) return []
    return analysis.skills.reduce((acc, skillCategory) => {
      return [...acc, ...skillCategory.items]
    }, [])
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>🚀 Resume Optimizer Dashboard</h1>
        <p>Complete AI-powered resume analysis and optimization</p>
      </div>

      {error && (
        <ErrorMessage
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      <div className="dashboard-content">
        {!resumeData ? (
          <ResumeUpload onUpload={handleResumeUpload} />
        ) : (
          <>
            <div className="analysis-header">
              <h2>📋 Analysis Results for: {resumeData.fileName}</h2>
              <button className="btn-new-upload" onClick={() => {
                setResumeData(null)
                setAnalysis(null)
                setJobComparison(null)
              }}>
                Upload Another Resume
              </button>
            </div>

            {loading ? (
              <div className="loading">
                <span className="spinner"></span>
                <p>Analyzing your resume with AI...</p>
              </div>
            ) : analysis ? (
              <>
                {/* Workflow Progress */}
                <div className="workflow-progress">
                  <div className="progress-step completed">
                    <span className="step-number">1</span>
                    <span className="step-label">Upload</span>
                  </div>
                  <div className="progress-step completed">
                    <span className="step-number">2</span>
                    <span className="step-label">Extract</span>
                  </div>
                  <div className="progress-step completed">
                    <span className="step-number">3</span>
                    <span className="step-label">Analyze</span>
                  </div>
                  <div className={`progress-step ${jobComparison ? 'completed' : ''}`}>
                    <span className="step-number">4</span>
                    <span className="step-label">Compare</span>
                  </div>
                  <div className="progress-step completed">
                    <span className="step-number">5</span>
                    <span className="step-label">Score</span>
                  </div>
                  <div className="progress-step completed">
                    <span className="step-number">6</span>
                    <span className="step-label">Suggest</span>
                  </div>
                  <div className="progress-step">
                    <span className="step-number">7</span>
                    <span className="step-label">Download</span>
                  </div>
                </div>

                {/* Main Analysis Grid */}
                <div className="analysis-grid">
                  <div className="analysis-column">
                    <ATSScore score={analysis.atsScore} details={analysis.atsDetails} />
                    <SkillAnalysis skills={analysis.skills} />
                  </div>
                  <div className="analysis-column">
                    <Suggestions suggestions={analysis.suggestions} />
                  </div>
                </div>

                {/* Job Description Comparison */}
                <div className="full-width-section">
                  <JobDescriptionComparison
                    resumeSkills={getAllSkills()}
                    onUpdate={handleJobComparison}
                  />
                </div>

                {/* Download Section */}
                <div className="full-width-section">
                  <DownloadResume
                    analysis={analysis}
                    resumeContent={resumeData.content}
                  />
                </div>
              </>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}

export default Dashboard
