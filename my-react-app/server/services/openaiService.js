import OpenAI from 'openai'

let openai = null

function getOpenAIClient() {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY environment variable is not set')
    }
    openai = new OpenAI({
      apiKey: apiKey
    })
  }
  return openai
}

export async function analyzeResumeWithAI(resumeContent) {
  try {
    const client = getOpenAIClient()
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `Analyze this resume and provide a detailed analysis in JSON format with the following structure:
{
  "atsScore": <number 0-100>,
  "atsDetails": {
    "keywordMatch": "<string>",
    "formatting": "<string>",
    "structure": "<string>"
  },
  "skills": {
    "technical": [<array of technical skills>],
    "soft": [<array of soft skills>]
  },
  "suggestions": [
    {
      "title": "<string>",
      "description": "<string>",
      "severity": "<high|medium|low>",
      "example": "<string>"
    }
  ]
}

Resume content:
${resumeContent}`
        }
      ]
    })

    // Extract JSON from response
    const responseText = message.content[0].text
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    
    if (!jsonMatch) {
      throw new Error('Could not parse AI response')
    }

    const analysis = JSON.parse(jsonMatch[0])
    return analysis
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw error
  }
}

export async function generateSuggestionsWithAI(resumeContent, atsScore, skills) {
  try {
    const client = getOpenAIClient()
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Based on this resume with ATS score ${atsScore}, provide 3-5 specific improvement suggestions in JSON array format:
[
  {
    "title": "<string>",
    "description": "<string>",
    "severity": "<high|medium|low>",
    "example": "<string>"
  }
]

Resume:
${resumeContent}`
        }
      ]
    })

    const responseText = message.content[0].text
    const jsonMatch = responseText.match(/\[[\s\S]*\]/)
    
    if (!jsonMatch) {
      return []
    }

    return JSON.parse(jsonMatch[0])
  } catch (error) {
    console.error('Error generating suggestions:', error)
    return []
  }
}
