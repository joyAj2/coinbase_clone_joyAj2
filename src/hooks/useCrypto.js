import { useMemo } from 'react'

/**
 * Filter, sort, and search crypto data.
 * @param {Object} options
 * @param {string} [options.searchQuery=''] - Filter by name or ticker/symbol
 * @param {string} [options.filterTab='all'] - 'all' | 'gainers' | 'losers' | 'new' | 'watchlist'
 * @param {string} [options.sortBy='marketCap'] - 'marketCap' | 'price' | 'change24h' | 'change7d' | 'volume' | 'name'
 * @param {string} [options.sortDir='desc'] - 'asc' | 'desc'
 * @param {string[]} [options.watchlist=[]] - Symbols for watchlist tab filter
 * @param {Array} [options.assets=[]] - Assets to filter and sort
 * @returns {{ assets: Array }}
 */
export function useCrypto(options = {}) {
  const {
    assets = [],
    searchQuery = '',
    filterTab = 'all',
    sortBy = 'marketCap',
    sortDir = 'desc',
    watchlist = [],
  } = options

  return useMemo(() => {
    let list = [...assets]

    // Tab filter
    if (filterTab === 'gainers') {
      list = list.filter((a) => (a.change24h ?? 0) > 0).sort((a, b) => (b.change24h ?? 0) - (a.change24h ?? 0))
    } else if (filterTab === 'losers') {
      list = list.filter((a) => (a.change24h ?? 0) < 0).sort((a, b) => (a.change24h ?? 0) - (b.change24h ?? 0))
    } else if (filterTab === 'new') {
      list = list.slice(-8)
    } else if (filterTab === 'watchlist') {
      list = watchlist.length > 0 ? list.filter((a) => watchlist.includes(a.symbol)) : []
    }

    // Search
    const q = searchQuery.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (a) =>
          (a.name && a.name.toLowerCase().includes(q)) ||
          (a.symbol && a.symbol.toLowerCase().includes(q)) ||
          (a.ticker && a.ticker.toLowerCase().includes(q)),
      )
    }

    // Sort (only when not already sorted by tab)
    if (filterTab !== 'gainers' && filterTab !== 'losers') {
      const key = sortBy
      const dir = sortDir === 'asc' ? 1 : -1
      list.sort((a, b) => {
        const va = a[key]
        const vb = b[key]
        if (typeof va === 'string' && typeof vb === 'string') {
          return dir * va.localeCompare(vb)
        }
        if (va == null && vb == null) return 0
        if (va == null) return dir
        if (vb == null) return -dir
        return dir * (va - vb)
      })
    }

    return { assets: list }
  }, [assets, searchQuery, filterTab, sortBy, sortDir, watchlist])
}
