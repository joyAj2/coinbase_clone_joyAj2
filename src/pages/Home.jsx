import { Link } from 'react-router-dom'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import PageContainer from '../components/layout/PageContainer'
import PriceTicker from '../components/crypto/PriceTicker'
import PriceChart from '../components/crypto/PriceChart'
import { trustStats } from '../data/cryptoData'
import { useCryptoFeed } from '../hooks/useCryptoFeed'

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
  return `$${value.toFixed(0)}`
}

function Home() {
  const { assets, loading, error } = useCryptoFeed('/api/crypto')
  const topAssets = assets.slice(0, 10)
  const hasMarketData = !loading && !error && assets.length > 0

  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200 py-14 sm:py-16 lg:py-20">
        <PageContainer className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              The most trusted cryptocurrency platform
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Buy, sell, and manage your crypto with confidence. Join millions using Coinbase to
              invest in the future of finance.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/signup" size="lg">
                Get Started
              </Button>
              <Button to="/learn" variant="secondary" size="lg">
                Learn More
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-slate-900">Top movers</h2>
              <Link to="/explore" className="text-sm font-semibold text-coinbase-blue hover:underline">
                View all
              </Link>
            </div>
            {loading ? (
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-slate-100 p-4 text-sm font-medium text-slate-600">
                <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-coinbase-blue" />
                Loading market movers...
              </div>
            ) : error ? (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            ) : (
              <ul className="mt-5 space-y-3">
                {topAssets.slice(0, 5).map((asset) => (
                  <li key={asset.id}>
                    <Link
                      to={`/asset/${asset.id}`}
                      className="flex items-center justify-between rounded-xl border border-slate-100 p-3 transition hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                          {asset.symbol}
                        </div>
                        <span className="font-medium text-slate-900">{asset.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-800">{formatPrice(asset.price)}</p>
                        <p
                          className={`text-xs font-semibold ${asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}
                        >
                          {asset.change24h >= 0 ? '+' : ''}
                          {asset.change24h.toFixed(2)}%
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </PageContainer>
      </section>

      {/* Animated price ticker */}
      {assets.length > 0 ? <PriceTicker assets={assets} /> : null}

      {/* Your portfolio (mock) */}
      <section className="border-b border-slate-200 py-14 sm:py-16">
        <PageContainer>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Your portfolio
          </h2>
          <p className="mt-2 text-slate-600">
            Track your holdings with mock data. Sign in to see your real portfolio.
          </p>
          <Card className="mt-8">
            {loading ? (
              <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-coinbase-blue" />
                Loading portfolio market data...
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Total balance</p>
                    <p className="mt-1 text-3xl font-bold text-slate-900 sm:text-4xl">$12,450.00</p>
                    <p className="mt-1 text-sm font-medium text-green-500">+2.34% (24h)</p>
                  </div>
                  <div className="h-24 w-full min-w-[200px] max-w-xs rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 sm:h-20">
                    <PriceChart
                      data={topAssets[0]?.chartData?.['1D'] || []}
                      width={280}
                      height={80}
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {['BTC', 'ETH', 'SOL'].map((symbol) => {
                    const asset = assets.find((a) => a.symbol === symbol)
                    if (!asset) return null
                    return (
                      <div
                        key={symbol}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-700 shadow-sm">
                            {symbol}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{asset.name}</p>
                            <p className="text-sm text-slate-500">{formatPrice(asset.price)}</p>
                          </div>
                        </div>
                        <p className={`text-sm font-semibold ${asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(2)}%
                        </p>
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </Card>
        </PageContainer>
      </section>

      {/* Top assets table */}
      <section className="border-b border-slate-200 py-14 sm:py-16">
        <PageContainer>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Top assets
            </h2>
            <Button to="/explore" variant="secondary">
              View all assets
            </Button>
          </div>
          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {loading ? (
              <div className="px-6 py-12 text-center text-sm font-medium text-slate-600">
                Loading top assets...
              </div>
            ) : error ? (
              <div className="px-6 py-12 text-center text-sm text-red-700">{error}</div>
            ) : hasMarketData ? (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Asset
                      </th>
                      <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Price
                      </th>
                      <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                        24h
                      </th>
                      <th className="hidden px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 md:table-cell">
                        Market cap
                      </th>
                      <th className="hidden w-24 px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500 sm:table-cell">
                        Chart
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {topAssets.map((asset) => (
                      <tr
                        key={asset.id}
                        className="border-t border-slate-100 transition hover:bg-slate-50/50"
                      >
                        <td className="px-4 py-4">
                          <Link
                            to={`/asset/${asset.id}`}
                            className="flex items-center gap-3 font-semibold text-slate-900 hover:text-coinbase-blue"
                          >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                              {asset.symbol}
                            </div>
                            {asset.name}
                          </Link>
                        </td>
                        <td className="px-4 py-4 text-right text-sm font-medium text-slate-800">
                          {formatPrice(asset.price)}
                        </td>
                        <td
                          className={`px-4 py-4 text-right text-sm font-semibold ${asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}
                        >
                          {asset.change24h >= 0 ? '+' : ''}
                          {asset.change24h.toFixed(2)}%
                        </td>
                        <td className="hidden px-4 py-4 text-right text-sm text-slate-600 md:table-cell">
                          {formatCompact(asset.marketCap)}
                        </td>
                        <td className="hidden w-24 px-4 py-3 sm:table-cell">
                          <div className="flex justify-end">
                            <PriceChart
                              data={asset.chartData['1D']}
                              width={80}
                              height={32}
                              className="rounded"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-6 py-12 text-center text-sm text-slate-600">
                No assets available right now.
              </div>
            )}
          </div>
        </PageContainer>
      </section>

      {/* Features: 3-column */}
      <section className="border-b border-slate-200 py-14 sm:py-16">
        <PageContainer>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Why choose Coinbase
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <Card>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Security</h3>
              <p className="mt-2 text-slate-600">
                Institutional-grade security and storage. Your assets are protected with
                industry-leading practices.
              </p>
            </Card>
            <Card>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-coinbase-blue">
                <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Ease of use</h3>
              <p className="mt-2 text-slate-600">
                Simple, intuitive interface. Buy and sell crypto in minutes with a few taps or
                clicks.
              </p>
            </Card>
            <Card>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Variety</h3>
              <p className="mt-2 text-slate-600">
                Access hundreds of cryptocurrencies. From Bitcoin to the latest tokens, all in one
                place.
              </p>
            </Card>
          </div>
        </PageContainer>
      </section>

      {/* Start your crypto journey CTA */}
      <section className="border-b border-slate-200 py-14 sm:py-16">
        <PageContainer>
          <div className="rounded-2xl bg-coinbase-blue px-6 py-14 text-center text-white sm:px-10 sm:py-16">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Start your crypto journey
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
              Create an account in minutes and buy your first crypto today.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                to="/signup"
                size="lg"
                className="!bg-white !text-coinbase-blue hover:!bg-blue-50"
              >
                Get Started
              </Button>
              <Button to="/learn" variant="secondary" size="lg" className="!border-white !text-white hover:!bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Trust indicators */}
      <section className="py-14 sm:py-16">
        <PageContainer>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Trusted by millions
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {trustStats.map((stat) => (
              <div key={stat.id} className="text-center">
                <p className="text-3xl font-bold text-coinbase-blue sm:text-4xl">{stat.value}</p>
                <p className="mt-2 text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>
    </>
  )
}

export default Home
