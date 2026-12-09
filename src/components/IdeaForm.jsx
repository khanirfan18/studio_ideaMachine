import { useEffect, useState } from 'react'
import { LANGUAGES, MAX_TOPIC_CHARS, MOODS, TYPES } from '../config.js'

function IdeaForm({ isLoading = false, selectedInputs = null, onSubmit }) {
  const [topic, setTopic] = useState('')
  const [type, setType] = useState(TYPES[0] || 'Song')
  const [mood, setMood] = useState(MOODS[0] || 'Cinematic')
  const [language, setLanguage] = useState(LANGUAGES[0] || 'English')
  const isDisabled = !topic.trim() || isLoading

  useEffect(() => {
    if (!selectedInputs) return
    setTopic((selectedInputs.topic || '').slice(0, MAX_TOPIC_CHARS))
    setType(TYPES.includes(selectedInputs.type) ? selectedInputs.type : TYPES[0] || 'Song')
    setMood(MOODS.includes(selectedInputs.mood) ? selectedInputs.mood : MOODS[0] || 'Cinematic')
    setLanguage(LANGUAGES.includes(selectedInputs.language) ? selectedInputs.language : LANGUAGES[0] || 'English')
  }, [selectedInputs])

  function handleTopicChange(event) {
    setTopic(event.target.value.slice(0, MAX_TOPIC_CHARS))
  }

  function handleTypeClick(event) {
    setType(event.currentTarget.value)
  }

  function handleMoodChange(event) {
    setMood(event.target.value)
  }

  function handleLanguageChange(event) {
    setLanguage(event.target.value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!isDisabled) onSubmit({ topic: topic.trim(), type, mood, language })
  }

  const selects = [
    { id: 'mood-select', label: 'Mood', value: mood, onChange: handleMoodChange, options: MOODS },
    { id: 'language-select', label: 'Language', value: language, onChange: handleLanguageChange, options: LANGUAGES },
  ]

  return (
    <form onSubmit={handleSubmit} className="bg-bg border border-line rounded-panel p-6 space-y-5">
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="topic-input" className="text-[14px] font-medium text-ink">Topic</label>
          <span className="font-mono text-[12px] text-muted">{topic.length}/{MAX_TOPIC_CHARS}</span>
        </div>
        <textarea
          id="topic-input" rows={4} maxLength={MAX_TOPIC_CHARS} value={topic} onChange={handleTopicChange}
          placeholder="Describe your song or short film..."
          className="mt-1.5 w-full rounded-control border border-line bg-bg px-3 py-2 text-[14px] text-ink placeholder:text-muted transition-colors duration-[120ms] focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
        />
      </div>
      <div>
        <span className="block text-[14px] font-medium text-ink">Type</span>
        <div className="mt-1.5 flex gap-2" role="group" aria-label="Type">
          {TYPES.map((option) => (
            <button
              key={option} type="button" value={option} aria-pressed={type === option} onClick={handleTypeClick}
              className={`h-[36px] rounded-control border px-3.5 text-[14px] font-medium transition-colors duration-[120ms] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                type === option
                  ? 'border-brand bg-brand-soft text-brand-dark'
                  : 'border-line bg-bg text-ink hover:bg-surface'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {selects.map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-[14px] font-medium text-ink">{field.label}</label>
            <select
              id={field.id} value={field.value} onChange={field.onChange}
              className="mt-1.5 h-[36px] w-full rounded-control border border-line bg-bg px-3 text-[14px] text-ink transition-colors duration-[120ms] focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
            >
              {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          </div>
        ))}
      </div>
      <button
        type="submit" disabled={isDisabled}
        className="h-[36px] w-full rounded-control bg-brand px-4 text-[14px] font-medium text-bg transition-colors duration-[120ms] hover:bg-brand-dark disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        {isLoading ? 'Generating' : 'Generate'}
      </button>
    </form>
  )
}

export default IdeaForm
