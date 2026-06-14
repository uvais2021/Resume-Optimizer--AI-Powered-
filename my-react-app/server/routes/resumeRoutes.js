import express from 'express'
import Resume from '../models/Resume.js'
import { analyzeResumeWithAI, generateSuggestionsWithAI } from '../services/openaiService.js'

const router = express.Router()

// Get all resumes
router.get('/', async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 })
    res.json(resumes)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single resume
router.get('/:id', async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id)
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' })
    }
    res.json(resume)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create new resume analysis
router.post('/analyze', async (req, res) => {
  try {
    const { fileName, content } = req.body

    if (!fileName || !content) {
      return res.status(400).json({ error: 'Missing fileName or content' })
    }

    // Analyze with OpenAI
    const aiAnalysis = await analyzeResumeWithAI(content)

    // Save to MongoDB
    const resume = new Resume({
      fileName,
      content,
      atsScore: aiAnalysis.atsScore,
      skills: aiAnalysis.skills,
      suggestions: aiAnalysis.suggestions,
      analysis: aiAnalysis
    })

    await resume.save()

    res.json({
      success: true,
      data: resume,
      analysis: aiAnalysis
    })
  } catch (error) {
    console.error('Error analyzing resume:', error)
    res.status(500).json({ error: error.message })
  }
})

// Update resume
router.put('/:id', async (req, res) => {
  try {
    const resume = await Resume.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    )

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' })
    }

    res.json(resume)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete resume
router.delete('/:id', async (req, res) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.id)

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' })
    }

    res.json({ success: true, message: 'Resume deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Generate suggestions for resume
router.post('/suggest', async (req, res) => {
  try {
    const { content, atsScore, skills } = req.body

    if (!content) {
      return res.status(400).json({ error: 'Missing content' })
    }

    // Generate suggestions with OpenAI
    const suggestions = await generateSuggestionsWithAI(content, atsScore, skills)

    res.json({
      success: true,
      suggestions: suggestions
    })
  } catch (error) {
    console.error('Error generating suggestions:', error)
    res.status(500).json({ error: error.message })
  }
})

export default router
