import { Link } from 'react-router-dom'
import { StarIcon } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'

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

function PctCell({ value }) {
  const isPositive = (value ?? 0) >= 0
  return (
    <span className={`font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
      {(value ?? 0) >= 0 ? '+' : ''}
      {(value ?? 0).toFixed(2)}%
    </span>
  )
}

function CryptoRow({ asset, isWatched = false, onToggleWatch }) {
  return (
    <tr className="border-b border-slate-200 transition hover:bg-slate-50">
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleWatch?.(asset.symbol)}
            className="shrink-0 rounded-full p-0.5 text-slate-400 hover:text-amber-500"
            aria-label={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            {isWatched ? (
              <StarIconSolid className="size-5 text-amber-500" />
            ) : (
              <StarIcon className="size-5" />
            )}
          </button>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
            {asset.symbol}
          </div>
          <Link to={`/asset/${asset.id}`} className="font-semibold text-slate-900 hover:text-coinbase-blue">
            {asset.name}
            <span className="ml-1.5 text-xs font-medium text-slate-500">{asset.ticker || asset.symbol}</span>
          </Link>
        </div>
      </td>
      <td className="px-4 py-3.5 text-sm font-medium text-slate-800">
        {formatPrice(asset.price)}
      </td>
      <td className="px-4 py-3.5 text-sm">
        <PctCell value={asset.change24h} />
      </td>
      <td className="hidden px-4 py-3.5 text-sm sm:table-cell">
        <PctCell value={asset.change7d} />
      </td>
      <td className="hidden px-4 py-3.5 text-sm text-slate-600 md:table-cell">
        {formatCompact(asset.marketCap)}
      </td>
      <td className="hidden px-4 py-3.5 text-sm text-slate-600 lg:table-cell">
        {formatCompact(asset.volume)}
      </td>
      <td className="px-4 py-3.5 text-right">
        <Link
          to={`/asset/${asset.id}`}
          className="inline-flex rounded-full bg-coinbase-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-coinbase-blue-hover"
        >
          Buy
        </Link>
      </td>
    </tr>
  )
}

export default CryptoRow
