const NAV_ITEMS = [
  { id: 'generate', label: 'Generate' },
  { id: 'saved', label: 'Saved' },
]

function SidebarContent({ activePage, savedCount, onNavigate }) {
  function handleNavClick(event) {
    onNavigate(event.currentTarget.value)
  }

  return (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-1">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-brand font-display text-[16px] font-semibold text-bg">
            I
          </div>
          <div>
            <p className="font-display text-[16px] font-semibold leading-tight tracking-[-0.02em] text-ink">
              Idea Machine
            </p>
            <p className="text-[12px] text-muted">Studio tools</p>
          </div>
        </div>
        <nav aria-label="Primary" className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                value={item.id}
                onClick={handleNavClick}
                aria-current={isActive ? 'page' : undefined}
                className={`flex h-[36px] w-full items-center justify-between rounded-control px-3 text-[14px] transition-colors duration-[120ms] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isActive
                    ? 'bg-brand-soft font-medium text-brand-dark'
                    : 'text-ink hover:bg-bg'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'saved' && savedCount > 0 && (
                  <span className="font-mono text-[12px] text-muted">{savedCount}</span>
                )}
              </button>
            )
          })}
        </nav>
      </div>
      <p className="border-t border-line px-1 pt-4 text-[12px] text-muted">
        Studio workspace
      </p>
    </div>
  )
}

function Sidebar({ activePage, savedCount, isMobileOpen, mobileOnly = false, onNavigate }) {
  if (mobileOnly) {
    if (!isMobileOpen) return null
    return (
      <div className="border-b border-line bg-surface md:hidden">
        <SidebarContent activePage={activePage} savedCount={savedCount} onNavigate={onNavigate} />
      </div>
    )
  }

  return (
    <aside className="hidden w-[232px] shrink-0 border-r border-line bg-surface md:block">
      <SidebarContent activePage={activePage} savedCount={savedCount} onNavigate={onNavigate} />
    </aside>
  )
}

export default Sidebar
