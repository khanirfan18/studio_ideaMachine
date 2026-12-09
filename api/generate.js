import { LANGUAGES, MAX_TOPIC_CHARS, MOODS, TYPES } from '../src/config.js'
import { buildRetryPrompt, buildSystemPrompt, buildUserPrompt } from '../src/lib/prompts.js'
import { validateIdeas } from '../src/lib/validate.js'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'openai/gpt-oss-120b'

function parseInput(rawBody) {
  let body = rawBody
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return { ok: false, error: 'Invalid request.' }
    }
  }
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request.' }
  }
  const topic = typeof body.topic === 'string' ? body.topic.trim() : ''
  if (!topic || topic.length > MAX_TOPIC_CHARS) {
    return { ok: false, error: 'Topic must be 1 to 200 characters.' }
  }
  if (!TYPES.includes(body.type) || !MOODS.includes(body.mood) || !LANGUAGES.includes(body.language)) {
    return { ok: false, error: 'Invalid type, mood, or language.' }
  }
  return { ok: true, value: { topic, type: body.type, mood: body.mood, language: body.language } }
}

async function callGroq(key, messages) {
  let groqRes
  try {
    groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: MODEL,
        reasoning_effort: 'low',
        max_completion_tokens: 2000,
        response_format: { type: 'json_object' },
        messages,
      }),
    })
  } catch {
    const err = new Error('Something went wrong. Try again.')
    err.status = 502
    throw err
  }

  if (groqRes.status === 401 || groqRes.status === 403) {
    const err = new Error('Server is not configured: API key rejected.')
    err.status = 500
    throw err
  }

  if (groqRes.status === 429) {
    const err = new Error('High traffic. Try again in a minute.')
    err.status = 429
    throw err
  }

  if (!groqRes.ok) {
    const err = new Error('Something went wrong. Try again.')
    err.status = 502
    throw err
  }

  let data
  try {
    data = await groqRes.json()
  } catch {
    return ''
  }

  return data?.choices?.[0]?.message?.content || ''
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const key = process.env.GROQ_API_KEY?.trim()
  if (!key) {
    return res.status(500).json({ error: 'Server is not configured: API key missing.' })
  }

  const inputCheck = parseInput(req.body)
  if (!inputCheck.ok) {
    return res.status(400).json({ error: inputCheck.error })
  }

  const messages = [
    { role: 'system', content: buildSystemPrompt() },
    { role: 'user', content: buildUserPrompt(inputCheck.value) },
  ]

  try {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const rawContent = await callGroq(key, messages)
      const cleaned = rawContent.replace(/```(?:json)?\s*/gi, '').replace(/```/g, '').trim()

      let validationError = 'Response was empty.'
      if (cleaned) {
        try {
          const check = validateIdeas(JSON.parse(cleaned))
          if (check.ok) {
            const hashtags = check.value.hashtags.filter((tag) => !/\d{4}/.test(tag))
            return res.status(200).json({ ...check.value, hashtags })
          }
          validationError = check.error
        } catch {
          validationError = 'Output was not valid JSON.'
        }
      }

      if (attempt === 0) {
        messages.push(
          { role: 'assistant', content: rawContent || '(empty)' },
          { role: 'user', content: buildRetryPrompt(validationError) },
        )
      }
    }

    return res.status(502).json({ error: 'The model returned an unexpected format. Try again.' })
  } catch (err) {
    return res.status(err.status || 502).json({ error: err.message || 'Something went wrong. Try again.' })
  }
}
