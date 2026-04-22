import { useEffect, useState } from 'react'
import api from '../api/axios'
import { cryptoAssets } from '../data/cryptoData'

function buildChartData(price, change24h = 0) {
  const base = Number(price) || 0
  return {
    '1H': [0.99, 1.01, 1, 1.02, 1.01, 1.03, 1.02, 1.04].map((factor) => Number((base * factor).toFixed(2))),
    '1D': [0.94, 0.96, 0.95, 0.98, 0.99, 1.01, 1.02, 1].map((factor) => Number((base * factor).toFixed(2))),
    '1W': [0.9, 0.92, 0.95, 0.97, 0.99, 1.01, 1.03, 1.02].map((factor) => Number((base * factor).toFixed(2))),
    '1M': [0.82, 0.86, 0.9, 0.93, 0.97, 1.01, 1.03, 1.04].map((factor) => Number((base * factor).toFixed(2))),
    '1Y': [0.55, 0.64, 0.72, 0.8, 0.88, 0.95, 1.02, 1.06].map((factor) => Number((base * factor).toFixed(2))),
    All: [0.35, 0.44, 0.52, 0.63, 0.74, 0.86, 0.97, 1 + change24h / 100].map((factor) =>
      Number((base * factor).toFixed(2)),
    ),
  }
}

function enrichAsset(asset) {
  const meta = cryptoAssets.find(
    (item) =>
      item.symbol?.toUpperCase() === asset.symbol?.toUpperCase() ||
      item.name?.toLowerCase() === asset.name?.toLowerCase(),
  )

  return {
    ...meta,
    ...asset,
    id: meta?.id || asset._id,
    ticker: meta?.ticker || asset.symbol,
    description:
      meta?.description ||
      `${asset.name} (${asset.symbol}) is available in this student demo project.`,
    marketCap: meta?.marketCap ?? asset.price * 1000000,
    volume: meta?.volume ?? asset.price * 50000,
    supply: meta?.supply ?? null,
    allTimeHigh: meta?.allTimeHigh ?? asset.price * 1.2,
    change7d: meta?.change7d ?? asset.change24h / 2,
    chartData: meta?.chartData || buildChartData(asset.price, asset.change24h),
  }
}

export function useCryptoFeed(endpoint = '/api/crypto') {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    const fetchAssets = async () => {
      try {
        setLoading(true)
        setError('')
        const { data } = await api.get(endpoint)
        if (!cancelled) {
          setAssets(data.map(enrichAsset))
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Unable to load cryptocurrency data right now.')
          setAssets([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchAssets()

    return () => {
      cancelled = true
    }
  }, [endpoint])

  return { assets, loading, error }
}
