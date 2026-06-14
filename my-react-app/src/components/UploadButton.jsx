import { useState } from 'react'
import './UploadButton.css'

function UploadButton() {
  const [file, setFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0]
    if (selectedFile) {
      // Validate file type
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
      // Create FormData to send the file
      const formData = new FormData()
      formData.append('resume', file)

      // TODO: Replace with your actual API endpoint
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        alert('Resume uploaded successfully!')
        setFile(null)
      } else {
        alert('Upload failed. Please try again.')
      }
    } catch (error) {
      console.error('Upload error:', error)
      alert('Error uploading file')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="upload-button-container">
      <div className="upload-input-wrapper">
        <input
          type="file"
          id="resume-upload"
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx"
          className="upload-input"
        />
        <label htmlFor="resume-upload" className="upload-label">
          <span className="upload-icon">📤</span>
          <span className="upload-text">
            {file ? file.name : 'Choose resume file'}
          </span>
        </label>
      </div>
      <button
        onClick={handleUpload}
        disabled={!file || isUploading}
        className={`upload-btn ${isUploading ? 'loading' : ''}`}
      >
        {isUploading ? 'Uploading...' : 'Upload Resume'}
      </button>
    </div>
  )
}

export default UploadButton
