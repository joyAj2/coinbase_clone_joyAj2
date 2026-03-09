import { useMemo } from 'react'

function formatPrice(value) {
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`
  if (value >= 1e3) return `$${value.toFixed(2)}`
  if (value >= 1) return `$${value.toFixed(2)}`
  return `$${value.toFixed(4)}`
}

function TickerItem({ symbol, price, change24h }) {
  const isPositive = (change24h ?? 0) >= 0
  return (
    <div className="flex shrink-0 items-center gap-3 border-r border-slate-200 px-4 py-2 last:border-r-0">
      <span className="text-sm font-semibold text-slate-900">{symbol}</span>
      <span className="text-sm text-slate-600">{formatPrice(price)}</span>
      <span className={`text-xs font-medium ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? '+' : ''}{(change24h ?? 0).toFixed(2)}%
      </span>
    </div>
  )
}

function PriceTicker({ assets, className = '' }) {
  const duplicated = useMemo(() => [...assets, ...assets], [assets])

  return (
    <div className={`overflow-hidden border-y border-slate-200 bg-slate-50/80 ${className}`}>
      <div className="flex animate-ticker py-2">
        {duplicated.map((asset, i) => (
          <TickerItem
            key={`${asset.id}-${i}`}
            symbol={asset.symbol}
            price={asset.price}
            change24h={asset.change24h}
          />
        ))}
      </div>
    </div>
  )
}

export default PriceTicker
