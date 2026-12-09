const SAVED_IDEAS_KEY = 'idea_machine_saved'
const MAX_SAVED_ITEMS = 20

export function loadSavedIdeas() {
  try {
    const raw = localStorage.getItem(SAVED_IDEAS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.slice(0, MAX_SAVED_ITEMS) : []
  } catch {
    return []
  }
}

export function saveIdeaEntry(inputs, result) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    topic: inputs.topic,
    type: inputs.type,
    mood: inputs.mood,
    language: inputs.language,
    date: new Date().toISOString(),
    result,
  }
  const updated = [entry, ...loadSavedIdeas()].slice(0, MAX_SAVED_ITEMS)
  localStorage.setItem(SAVED_IDEAS_KEY, JSON.stringify(updated))
  return updated
}

export function clearSavedIdeas() {
  localStorage.removeItem(SAVED_IDEAS_KEY)
  return []
}
