import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [selectedCurrency, setSelectedCurrency] = useState('USD')
  const [watchlist, setWatchlist] = useState(['BTC', 'ETH'])
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const toggleWatchlist = useCallback((symbol) => {
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol],
    )
  }, [])

  const isWatched = useCallback(
    (symbol) => watchlist.includes(symbol),
    [watchlist],
  )

  const value = useMemo(
    () => ({
      selectedCurrency,
      setSelectedCurrency,
      watchlist,
      watchedSymbols: watchlist,
      toggleWatchlist,
      isWatched,
      isLoggedIn,
      setLoggedIn: setIsLoggedIn,
    }),
    [selectedCurrency, watchlist, toggleWatchlist, isWatched, isLoggedIn],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

/** Same API as legacy WatchlistContext for drop-in replacement */
export function useWatchlist() {
  const { watchedSymbols, isWatched, toggleWatchlist } = useApp()
  return { watchedSymbols, isWatched, toggleWatchlist }
}
