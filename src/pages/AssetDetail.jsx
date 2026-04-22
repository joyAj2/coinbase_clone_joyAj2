import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { StarIcon } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import PageContainer from '../components/layout/PageContainer'
import PriceChart from '../components/crypto/PriceChart'
import { useWatchlist } from '../context/AppContext'
import { useCryptoFeed } from '../hooks/useCryptoFeed'

const TIME_RANGES = ['1H', '1D', '1W', '1M', '1Y', 'All']

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value > 100 ? 2 : 4,
  }).format(value)
}

function formatCompact(value) {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
  if (value >= 1e3) return `$${(value / 1e3).toFixed(2)}K`
  return `$${value.toFixed(0)}`
}

function formatSupply(value) {
  if (!value) return '—'
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`
  if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`
  return value.toLocaleString()
}

function AssetDetail() {
  const { id } = useParams()
  const [timeRange, setTimeRange] = useState('1D')
  const { isWatched, toggleWatchlist } = useWatchlist()
  const { assets: cryptoAssets, loading, error } = useCryptoFeed('/api/crypto')
  const asset = cryptoAssets.find((coin) => String(coin.id) === String(id))

  if (loading) {
    return (
      <section className="py-16">
        <PageContainer>
          <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
            <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-coinbase-blue" />
            Loading asset details...
          </div>
        </PageContainer>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-16">
        <PageContainer>
          <div className="rounded-xl border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">
            {error}
          </div>
        </PageContainer>
      </section>
    )
  }

  if (!asset) {
    return (
      <section className="py-16">
        <PageContainer>
          <h1 className="text-3xl font-bold text-slate-900">Asset not found</h1>
          <p className="mt-3 text-slate-600">Try searching in the Explore page.</p>
          <Button to="/explore" className="mt-6">
            Go to Explore
          </Button>
        </PageContainer>
      </section>
    )
  }

  const chartData = asset.chartData?.[timeRange] || asset.chartData?.['1D'] || []
  const positive = (asset.change24h ?? 0) >= 0
  const related = cryptoAssets.filter((a) => a.id !== asset.id).slice(0, 6)

  return (
    <section className="py-10 sm:py-14">
      <PageContainer>
        <Link
          to="/explore"
          className="inline-flex text-sm font-semibold text-coinbase-blue hover:underline"
        >
          ← Back to Explore
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-lg font-semibold text-slate-700">
                    {asset.symbol}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{asset.name}</h1>
                    <p className="text-sm font-medium text-slate-500">{asset.ticker || asset.symbol}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleWatchlist(asset.symbol)}
                  className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-amber-500"
                  aria-label={isWatched(asset.symbol) ? 'Remove from watchlist' : 'Add to watchlist'}
                >
                  {isWatched(asset.symbol) ? (
                    <StarIconSolid className="size-6 text-amber-500" />
                  ) : (
                    <StarIcon className="size-6" />
                  )}
                </button>
              </div>

              <div className="mt-6">
                <p className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
                  {formatPrice(asset.price)}
                </p>
                <p
                  className={`mt-2 text-lg font-semibold ${positive ? 'text-green-500' : 'text-red-500'}`}
                >
                  {positive ? '+' : ''}
                  {(asset.change24h ?? 0).toFixed(2)}% (24h)
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {TIME_RANGES.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setTimeRange(range)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      timeRange === range
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>

              <div className="mt-6 h-64 w-full overflow-hidden rounded-xl bg-slate-50 sm:h-72">
                <PriceChart data={chartData} height={280} className="h-full w-full rounded-xl" />
              </div>

              <div className="mt-6 flex gap-3">
                <Button to="/signup" className="flex-1 sm:flex-none">
                  Buy
                </Button>
                <Button variant="secondary" className="flex-1 sm:flex-none">
                  Sell
                </Button>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-slate-900">About {asset.name}</h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {asset.description || `${asset.name} (${asset.symbol}) is a digital asset available on the platform.`}
              </p>
            </Card>

            {related.length > 0 && (
              <Card>
                <h2 className="text-xl font-semibold text-slate-900">Related assets</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {related.map((a) => (
                    <Link
                      key={a.id}
                      to={`/asset/${a.id}`}
                      className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                          {a.symbol}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{a.name}</p>
                          <p className="text-sm text-slate-500">{formatPrice(a.price)}</p>
                        </div>
                      </div>
                      <p
                        className={`text-sm font-semibold ${(a.change24h ?? 0) >= 0 ? 'text-green-500' : 'text-red-500'}`}
                      >
                        {(a.change24h ?? 0) >= 0 ? '+' : ''}
                        {(a.change24h ?? 0).toFixed(2)}%
                      </p>
                    </Link>
                  ))}
                </div>
              </Card>
            )}
          </div>

          <div>
            <Card className="lg:sticky lg:top-24">
              <h2 className="text-xl font-semibold text-slate-900">Market stats</h2>
              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Market cap</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {formatCompact(asset.marketCap)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Volume (24h)</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {formatCompact(asset.volume)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Circulating supply</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {formatSupply(asset.supply)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">All-time high</dt>
                  <dd className="font-semibold text-slate-900 text-right">
                    {asset.allTimeHigh ? formatPrice(asset.allTimeHigh) : '—'}
                  </dd>
                </div>
              </dl>
              <Button to="/signup" fullWidth className="mt-8">
                Trade {asset.symbol}
              </Button>
            </Card>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default AssetDetail
