import { useEffect, useState } from 'react'

const STORAGE_KEY = 'coinbase-demo-banner-dismissed'

function DemoBanner() {
  const [dismissed, setDismissed] = useState(true)

  useEffect(() => {
    setDismissed(sessionStorage.getItem(STORAGE_KEY) === 'true')
  }, [])

  const handleDismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, 'true')
    setDismissed(true)
  }

  if (dismissed) {
    return null
  }

  return (
    <div className="sticky top-0 z-40 border-b border-amber-300 bg-amber-100 text-amber-950">
      <div className="mx-auto flex max-w-[1200px] items-start justify-between gap-4 px-4 py-3 text-sm sm:px-6 lg:px-8">
        <p className="pr-4">
          ⚠️ This is a student demo project. Not affiliated with or endorsed by Coinbase. Do not
          enter real personal information.
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          className="shrink-0 rounded-full px-2 py-1 text-base leading-none transition hover:bg-amber-200"
          aria-label="Dismiss demo banner"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default DemoBanner
