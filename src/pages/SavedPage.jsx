function formatSavedDate(isoString) {
  if (!isoString) return '-'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

function SavedPage({ items, onOpenItem, onClearAll }) {
  function handleOpenClick(event) {
    const id = event.currentTarget.value
    const found = items.find((item) => item.id === id)
    if (found) onOpenItem(found)
  }

  if (items.length === 0) {
    return (
      <section className="bg-bg border border-line rounded-panel p-6">
        <p className="text-[14px] text-muted">
          Nothing saved yet. Generated ideas appear here.
        </p>
      </section>
    )
  }

  return (
    <section className="bg-bg border border-line rounded-panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <p className="text-[14px] font-medium text-ink">Saved generations ({items.length})</p>
        <button
          type="button"
          onClick={onClearAll}
          className="h-[36px] rounded-control border border-line bg-bg px-3.5 text-[14px] font-medium text-ink transition-colors duration-[120ms] hover:bg-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          Clear all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-line bg-surface text-[12px] font-medium text-muted">
              <th className="px-5 py-3 font-medium">Topic</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Mood</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-5 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((item) => (
              <tr key={item.id} className="transition-colors duration-[120ms] hover:bg-surface">
                <td className="max-w-xs px-5 py-3 font-medium text-ink truncate">{item.topic}</td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">{item.type}</td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">{item.mood}</td>
                <td className="px-4 py-3 text-muted whitespace-nowrap">{formatSavedDate(item.date)}</td>
                <td className="px-5 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    value={item.id}
                    onClick={handleOpenClick}
                    className="h-[32px] rounded-control border border-line bg-bg px-3 text-[12px] font-medium text-ink transition-colors duration-[120ms] hover:bg-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default SavedPage
