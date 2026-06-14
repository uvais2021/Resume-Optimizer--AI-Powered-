import { useState } from 'react'
import './ResumeUpload.css'

function ResumeUpload({ onUpload }) {
  const [file, setFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!validTypes.includes(selectedFile.type)) {
        alert('Please upload a PDF, DOC, or DOCX file')
        return
      }
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file first')
      return
    }

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append('resume', file)

      // Simulate file reading for demo purposes
      const text = await file.text()
      onUpload({
        file: file,
        content: text,
        fileName: file.name
      })
      setFile(null)
    } catch (error) {
      console.error('Upload error:', error)
      alert('Error uploading file')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="resume-upload">
      <div className="upload-box">
        <div className="upload-icon">📄</div>
        <h2>Upload Your Resume</h2>
        <p>Drag and drop your resume or click to browse</p>
        
        <div className="upload-input-wrapper">
          <input
            type="file"
            id="resume-file"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
            className="upload-input"
          />
          <label htmlFor="resume-file" className="upload-label">
            {file ? file.name : 'Choose file (PDF, DOC, DOCX)'}
          </label>
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || isUploading}
          className={`upload-btn ${isUploading ? 'loading' : ''}`}
        >
          {isUploading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      </div>
    </div>
  )
}

export default ResumeUpload
