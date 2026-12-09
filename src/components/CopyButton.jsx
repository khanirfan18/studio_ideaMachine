import { useEffect, useRef, useState } from 'react'

const COPIED_DURATION_MS = 1500

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return
    }
    if (timerRef.current) clearTimeout(timerRef.current)
    setCopied(true)
    timerRef.current = setTimeout(() => setCopied(false), COPIED_DURATION_MS)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`h-[36px] shrink-0 rounded-control border px-3 text-[12px] font-medium transition-colors duration-[120ms] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        copied
          ? 'border-brand bg-brand-soft text-brand-dark'
          : 'border-line bg-bg text-ink hover:bg-surface'
      }`}
    >
      {copied ? 'Copied' : label}
    </button>
  )
}

export default CopyButton
