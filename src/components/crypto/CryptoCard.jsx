import Card from '../common/Card'

function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value > 100 ? 2 : 4,
  }).format(value)
}

function CryptoCard({ asset }) {
  const positive = asset.change24h >= 0

  return (
    <Card className="space-y-2.5 border-slate-200 shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
      <div className="flex items-center justify-between">
        <p className="text-[12px] leading-4 font-semibold tracking-[0.04em] text-slate-500">
          {asset.symbol}
        </p>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
          {asset.symbol[0]}
        </span>
      </div>
      <h3 className="text-[20px] leading-6 font-bold tracking-[-0.01em] text-slate-900">{asset.name}</h3>
      <p className="text-[30px] leading-[1.05] font-semibold tracking-[-0.01em] text-slate-900">
        {formatPrice(asset.price)}
      </p>
      <p className={`text-[13px] leading-5 font-semibold ${positive ? 'text-green-600' : 'text-red-600'}`}>
        {positive ? '+' : ''}
        {asset.change24h.toFixed(2)}% (24h)
      </p>
    </Card>
  )
}

export default CryptoCard
