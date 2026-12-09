import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import GeneratePage from './pages/GeneratePage.jsx'
import SavedPage from './pages/SavedPage.jsx'
import { generateIdeas } from './lib/generate.js'
import { clearSavedIdeas, loadSavedIdeas, saveIdeaEntry } from './lib/storage.js'

const PAGE_TITLES = {
  generate: 'Generate',
  saved: 'Saved',
}

function App() {
  const [activePage, setActivePage] = useState('generate')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [lastInputs, setLastInputs] = useState(null)
  const [selectedInputs, setSelectedInputs] = useState(null)
  const [savedIdeas, setSavedIdeas] = useState(loadSavedIdeas)

  function handleNavigate(page) {
    setActivePage(page)
    setIsMobileOpen(false)
  }

  function handleToggleMobile() {
    setIsMobileOpen((prev) => !prev)
  }

  async function handleGenerate(values) {
    setLastInputs(values)
    setIsLoading(true)
    setError('')
    try {
      const data = await generateIdeas(values)
      setResult(data)
      setSavedIdeas(saveIdeaEntry(values, data))
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again.')
    } finally {
      setIsLoading(false)
    }
  }

  function handleRegenerate() {
    if (lastInputs && !isLoading) {
      handleGenerate(lastInputs)
    }
  }

  function handleOpenSaved(item) {
    const inputs = { topic: item.topic, type: item.type, mood: item.mood, language: item.language }
    setSelectedInputs({ ...inputs })
    setLastInputs(inputs)
    setResult(item.result)
    setError('')
    setActivePage('generate')
  }

  function handleClearSaved() {
    setSavedIdeas(clearSavedIdeas())
  }

  return (
    <div className="min-h-screen bg-bg text-ink text-[14px] font-sans md:flex">
      <Sidebar
        activePage={activePage}
        savedCount={savedIdeas.length}
        onNavigate={handleNavigate}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          title={PAGE_TITLES[activePage]}
          isMobileOpen={isMobileOpen}
          onToggleMobile={handleToggleMobile}
        />
        <Sidebar
          activePage={activePage}
          savedCount={savedIdeas.length}
          isMobileOpen={isMobileOpen}
          mobileOnly
          onNavigate={handleNavigate}
        />
        <main className="flex-1 p-4 sm:p-6">
          {activePage === 'generate' ? (
            <GeneratePage
              result={result}
              isLoading={isLoading}
              error={error}
              canRegenerate={Boolean(lastInputs) && !isLoading}
              selectedInputs={selectedInputs}
              onSubmit={handleGenerate}
              onRegenerate={handleRegenerate}
            />
          ) : (
            <SavedPage
              items={savedIdeas}
              onOpenItem={handleOpenSaved}
              onClearAll={handleClearSaved}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
