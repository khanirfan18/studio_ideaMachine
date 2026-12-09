function TopBar({ title, isMobileOpen, onToggleMobile }) {
  return (
    <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-line bg-bg px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleMobile}
          aria-expanded={isMobileOpen}
          aria-label="Toggle navigation menu"
          className="h-[36px] rounded-control border border-line bg-bg px-3 text-[14px] font-medium text-ink transition-colors duration-[120ms] hover:bg-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand md:hidden"
        >
          {isMobileOpen ? 'Close' : 'Menu'}
        </button>
        <h1 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h1>
      </div>
      <p className="text-[12px] text-muted">Model: gpt-oss-120b</p>
    </header>
  )
}

export default TopBar
