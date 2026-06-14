import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  atsScore: {
    type: Number,
    default: 0
  },
  skills: {
    technical: [String],
    soft: [String],
    other: [String]
  },
  suggestions: [{
    title: String,
    description: String,
    severity: String,
    example: String
  }],
  analysis: {
    type: mongoose.Schema.Types.Mixed
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

const Resume = mongoose.model('Resume', resumeSchema)

export default Resume
