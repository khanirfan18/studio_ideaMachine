import { useEffect, useState } from 'react'
import { MAX_TITLE_CHARS } from '../config.js'
import CopyButton from './CopyButton.jsx'

function Results({ result, isLoading, error, canRegenerate, onRegenerate }) {
  const [titles, setTitles] = useState([])

  useEffect(() => {
    setTitles(result ? result.titles : [])
  }, [result])

  function handleTitleChange(event) {
    const index = Number(event.currentTarget.dataset.index)
    const nextText = event.target.value
    setTitles((prev) => prev.map((item, i) => (i === index ? { ...item, text: nextText } : item)))
  }

  if (isLoading) {
    return (
      <section aria-label="Results" className="bg-bg border border-line rounded-panel p-6">
        <p className="text-[14px] text-muted">Generating</p>
      </section>
    )
  }

  if (error) {
    return (
      <div role="alert" className="bg-bg border border-line border-l-2 border-l-danger rounded-panel p-4 text-[14px] text-danger">
        {error}
      </div>
    )
  }

  if (!result) {
    return (
      <section aria-label="Results" className="bg-bg border border-line rounded-panel p-6">
        <p className="text-[14px] text-muted">
          Describe a topic and press Generate to create titles, a description, and hashtags.
        </p>
      </section>
    )
  }

  return (
    <div aria-label="Results" className="space-y-5">
      <section className="bg-bg border border-line rounded-panel overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-ink">Titles</h2>
          <button
            type="button" onClick={onRegenerate} disabled={!canRegenerate}
            className="h-[36px] rounded-control border border-line bg-bg px-3.5 text-[14px] font-medium text-ink transition-colors duration-[120ms] hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Regenerate
          </button>
        </div>
        <ul className="divide-y divide-line">
          {titles.map((item, index) => (
            <li key={index} className="p-4 space-y-2 transition-colors duration-[120ms] hover:bg-surface">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="text" data-index={index} value={item.text} onChange={handleTitleChange} aria-label={`Title ${index + 1}`}
                  className="h-[36px] flex-1 min-w-0 rounded-control border border-line bg-bg px-3 text-[14px] font-medium text-ink transition-colors duration-[120ms] focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                />
                <div className="flex items-center justify-end gap-2 shrink-0">
                  <span className="rounded-control bg-brand-soft px-2.5 py-1 text-[12px] font-medium text-brand-dark">{item.angle}</span>
                  <span className={`font-mono text-[12px] ${item.text.length > MAX_TITLE_CHARS ? 'text-danger font-medium' : 'text-muted'}`}>
                    {item.text.length}/{MAX_TITLE_CHARS}
                  </span>
                  <CopyButton text={item.text} />
                </div>
              </div>
              <p className="text-[12px] text-muted">{item.why}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bg border border-line rounded-panel p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-ink">Description</h2>
          <CopyButton text={result.description} />
        </div>
        <p className="text-[14px] text-ink whitespace-pre-wrap">{result.description}</p>
      </section>

      <section className="bg-bg border border-line rounded-panel p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-ink">Hashtags</h2>
          <CopyButton text={result.hashtags.join(' ')} label="Copy all" />
        </div>
        <div className="flex flex-wrap gap-2">
          {result.hashtags.map((tag, index) => (
            <span key={`${tag}-${index}`} className="rounded-control bg-brand-soft px-2.5 py-1 text-[12px] text-brand-dark">{tag}</span>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Results
