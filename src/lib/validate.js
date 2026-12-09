export function validateIdeas(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { ok: false, error: 'Output must be a JSON object.' }
  }

  if (!Array.isArray(data.titles) || data.titles.length !== 5) {
    return { ok: false, error: 'titles must be an array of 5 items.' }
  }

  const titles = []
  for (const item of data.titles) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return { ok: false, error: 'Each title item must be an object.' }
    }
    if (
      typeof item.text !== 'string' ||
      !item.text.trim() ||
      typeof item.angle !== 'string' ||
      !item.angle.trim() ||
      typeof item.why !== 'string' ||
      !item.why.trim()
    ) {
      return { ok: false, error: 'Each title needs non-empty text, angle, and why.' }
    }
    titles.push({
      text: item.text.trim(),
      angle: item.angle.trim(),
      why: item.why.trim(),
    })
  }

  if (typeof data.description !== 'string' || !data.description.trim()) {
    return { ok: false, error: 'description must be a non-empty string.' }
  }

  if (!Array.isArray(data.hashtags) || data.hashtags.length < 15 || data.hashtags.length > 20) {
    return { ok: false, error: 'hashtags must be an array of 15 to 20 strings.' }
  }

  const hashtags = []
  for (const tag of data.hashtags) {
    if (typeof tag !== 'string' || !tag.trim()) {
      return { ok: false, error: 'Every hashtag must be a non-empty string.' }
    }
    const trimmed = tag.trim()
    hashtags.push(trimmed.startsWith('#') ? trimmed : `#${trimmed}`)
  }

  return { ok: true, value: { titles, description: data.description.trim(), hashtags } }
}
