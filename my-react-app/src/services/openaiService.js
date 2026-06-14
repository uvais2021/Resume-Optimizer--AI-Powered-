/**
 * Client-side service for resume analysis
 * Calls the backend API for OpenAI analysis and MongoDB storage
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function analyzeResumeWithAI(content) {
  try {
    const response = await fetch(`${API_URL}/resumes/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fileName: 'resume.txt',
        content: content
      })
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.analysis
  } catch (error) {
    console.error('Error analyzing resume:', error)
    throw error
  }
}

export async function generateSuggestionsWithAI(content, atsScore, skills) {
  try {
    const response = await fetch(`${API_URL}/resumes/suggest`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        content,
        atsScore,
        skills
      })
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.suggestions
  } catch (error) {
    console.error('Error generating suggestions:', error)
    return []
  }
}

export async function getAllResumes() {
  try {
    const response = await fetch(`${API_URL}/resumes`, {
      method: 'GET'
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching resumes:', error)
    return []
  }
}

export async function getResume(id) {
  try {
    const response = await fetch(`${API_URL}/resumes/${id}`, {
      method: 'GET'
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching resume:', error)
    throw error
  }
}

export async function deleteResume(id) {
  try {
    const response = await fetch(`${API_URL}/resumes/${id}`, {
      method: 'DELETE'
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error deleting resume:', error)
    throw error
  }
}
