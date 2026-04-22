import { useEffect, useState } from 'react'
import Card from '../components/common/Card'
import PageContainer from '../components/layout/PageContainer'
import ProtectedRoute from '../components/ProtectedRoute'
import api from '../api/axios'

function ProfileContent() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    const fetchProfile = async () => {
      try {
        setLoading(true)
        const { data } = await api.get('/api/auth/profile')
        if (!cancelled) {
          setProfile(data)
          setError('')
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Unable to load your profile.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchProfile()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="py-14">
      <PageContainer className="flex justify-center">
        <div className="w-full max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-[44px]">
            Profile
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Manage the details tied to your student demo account.
          </p>

          <Card className="mt-8">
            {loading ? (
              <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-coinbase-blue" />
                Loading profile...
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            ) : (
              <dl className="space-y-5">
                <div>
                  <dt className="text-sm font-medium text-slate-500">Name</dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-900">{profile?.name}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500">Email</dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-900">{profile?.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500">Member since</dt>
                  <dd className="mt-1 text-lg font-semibold text-slate-900">
                    {profile?.createdAt
                      ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                      : '—'}
                  </dd>
                </div>
              </dl>
            )}
          </Card>
        </div>
      </PageContainer>
    </section>
  )
}

function Profile() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
}

export default Profile
