import { useState } from 'react'
import CryptoTable from '../components/crypto/CryptoTable'
import Input from '../components/common/Input'
import PageContainer from '../components/layout/PageContainer'
import { useWatchlist } from '../context/AppContext'
import { useCrypto } from '../hooks/useCrypto'
import { useCryptoFeed } from '../hooks/useCryptoFeed'

const TABS = [
  { id: 'all', label: 'All Assets' },
  { id: 'gainers', label: 'Gainers' },
  { id: 'losers', label: 'Losers' },
  { id: 'new', label: 'New' },
  { id: 'watchlist', label: 'Watchlist' },
]

function Explore() {
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [sortBy, setSortBy] = useState('marketCap')
  const [sortDir, setSortDir] = useState('desc')
  const { watchedSymbols, isWatched, toggleWatchlist } = useWatchlist()
  const { assets: allAssets, loading: allLoading, error: allError } = useCryptoFeed('/api/crypto')
  const { assets: gainersAssets, loading: gainersLoading, error: gainersError } = useCryptoFeed('/api/crypto/gainers')
  const { assets: newAssets, loading: newLoading, error: newError } = useCryptoFeed('/api/crypto/new')

  const activeAssets =
    activeTab === 'gainers'
      ? gainersAssets
      : activeTab === 'new'
        ? newAssets
        : allAssets

  const activeLoading =
    activeTab === 'gainers' ? gainersLoading : activeTab === 'new' ? newLoading : allLoading

  const activeError =
    activeTab === 'gainers' ? gainersError : activeTab === 'new' ? newError : allError

  const { assets: filteredAssets } = useCrypto({
    assets: activeAssets,
    searchQuery: query,
    filterTab: activeTab,
    sortBy,
    sortDir,
    watchlist: watchedSymbols,
  })

  const handleSort = (key) => {
    setSortBy(key)
    setSortDir((prev) => (sortBy === key ? (prev === 'asc' ? 'desc' : 'asc') : 'desc'))
  }

  return (
    <section className="py-14">
      <PageContainer>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-[44px]">
          Explore crypto
        </h1>
        <p className="mt-3 text-lg text-slate-600">
          Search and filter cryptocurrencies. Sort by price, 24h change, market cap, and more.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.id === 'watchlist' ? `Watchlist (${watchedSymbols.length})` : tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8 max-w-md">
          <Input
            id="asset-search"
            label="Search assets"
            placeholder="Try BTC, ETH, Solana..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="mt-8">
          {activeLoading ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-6 py-12 text-center">
              <div className="inline-flex items-center gap-3 text-sm font-medium text-slate-600">
                <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-coinbase-blue" />
                Loading crypto data...
              </div>
            </div>
          ) : activeError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center text-sm text-red-700">
              {activeError}
            </div>
          ) : filteredAssets.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-6 py-12 text-center">
              <p className="text-slate-600">
                {activeTab === 'watchlist'
                  ? 'Add assets to your watchlist to see them here.'
                  : 'No assets match your search.'}
              </p>
            </div>
          ) : (
            <CryptoTable
              assets={filteredAssets}
              isWatched={isWatched}
              onToggleWatch={toggleWatchlist}
              sortBy={sortBy}
              sortDir={sortDir}
              onSort={handleSort}
            />
          )}
        </div>
      </PageContainer>
    </section>
  )
}

export default Explore
