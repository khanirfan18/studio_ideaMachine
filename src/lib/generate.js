export async function generateIdeas({ topic, type, mood, language }) {
  let response
  try {
    response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, type, mood, language }),
    })
  } catch (err) {
    throw new Error(`Network error: ${err.message}`)
  }

  const rawText = await response.text()
  let data = null
  try {
    data = rawText ? JSON.parse(rawText) : null
  } catch {
    throw new Error('API route not found. Run with vercel dev.')
  }

  if (!response.ok) {
    throw new Error(data?.error || `Request failed with status ${response.status}`)
  }

  return data
}
