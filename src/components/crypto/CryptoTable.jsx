import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline'
import CryptoRow from './CryptoRow'

function SortHeader({ label, sortKey, sortBy, sortDir, onSort }) {
  const isActive = sortBy === sortKey
  return (
    <button
      type="button"
      onClick={() => onSort(sortKey)}
      className="inline-flex items-center gap-1 text-left text-xs font-semibold uppercase tracking-wider text-slate-500 transition hover:text-slate-700"
    >
      {label}
      {isActive && (
        <span className="text-slate-700">
          {sortDir === 'asc' ? (
            <ChevronUpIcon className="size-3.5" />
          ) : (
            <ChevronDownIcon className="size-3.5" />
          )}
        </span>
      )}
    </button>
  )
}

function CryptoTable({ assets, isWatched, onToggleWatch, sortBy, sortDir, onSort }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                Asset
              </th>
              <th className="px-4 py-3.5 text-right">
                <SortHeader label="Price" sortKey="price" sortBy={sortBy} sortDir={sortDir} onSort={onSort} />
              </th>
              <th className="px-4 py-3.5 text-right">
                <SortHeader label="24h" sortKey="change24h" sortBy={sortBy} sortDir={sortDir} onSort={onSort} />
              </th>
              <th className="hidden px-4 py-3.5 text-right sm:table-cell">
                <SortHeader label="7d" sortKey="change7d" sortBy={sortBy} sortDir={sortDir} onSort={onSort} />
              </th>
              <th className="hidden px-4 py-3.5 text-right md:table-cell">
                <SortHeader label="Market cap" sortKey="marketCap" sortBy={sortBy} sortDir={sortDir} onSort={onSort} />
              </th>
              <th className="hidden px-4 py-3.5 text-right lg:table-cell">
                <SortHeader label="Volume" sortKey="volume" sortBy={sortBy} sortDir={sortDir} onSort={onSort} />
              </th>
              <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <CryptoRow
                key={asset.id}
                asset={asset}
                isWatched={isWatched?.(asset.symbol)}
                onToggleWatch={onToggleWatch}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CryptoTable
