import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import PageContainer from '../components/layout/PageContainer'
import { useAuth } from '../context/AuthContext'

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '')
}

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: '' }
  let score = 0
  if (password.length >= 8) score += 1
  if (password.length >= 12) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1
  if (score <= 1) return { level: 1, label: 'Weak' }
  if (score <= 3) return { level: 2, label: 'Fair' }
  return { level: 3, label: 'Strong' }
}

function SignUp() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const strength = useMemo(() => getPasswordStrength(password), [password])

  const validate = () => {
    const next = {}
    if (!firstName.trim()) next.firstName = 'First name is required'
    if (!lastName.trim()) next.lastName = 'Last name is required'
    if (!email.trim()) next.email = 'Email is required'
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address'
    if (!password) next.password = 'Password is required'
    else if (password.length < 8) next.password = 'Password must be at least 8 characters'
    if (password !== confirmPassword) next.confirmPassword = 'Passwords do not match'
    if (!agreeTerms) next.agreeTerms = 'You must accept the terms and conditions'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      password: true,
      confirmPassword: true,
      agreeTerms: true,
    })
    if (!validate()) return
    try {
      setSubmitting(true)
      setSubmitError('')
      await register(`${firstName.trim()} ${lastName.trim()}`, email, password)
      navigate('/', { replace: true })
    } catch (error) {
      setSubmitError(error.response?.data?.message || 'Unable to create your account right now.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="py-14">
      <PageContainer className="flex justify-center">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Create account
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Join in minutes and start building your crypto portfolio.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              {submitError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {submitError}
                </div>
              ) : null}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  id="signup-firstname"
                  label="First name"
                  type="text"
                  placeholder="Jane"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                  error={touched.firstName ? errors.firstName : undefined}
                  autoComplete="given-name"
                />
                <Input
                  id="signup-lastname"
                  label="Last name"
                  type="text"
                  placeholder="Doe"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                  error={touched.lastName ? errors.lastName : undefined}
                  autoComplete="family-name"
                />
              </div>
              <Input
                id="signup-email"
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                error={touched.email ? errors.email : undefined}
                autoComplete="email"
              />
              <div>
                <Input
                  id="signup-password"
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  error={touched.password ? errors.password : undefined}
                  autoComplete="new-password"
                />
                {password && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full ${
                            i <= strength.level
                              ? strength.level === 1
                                ? 'bg-red-400'
                                : strength.level === 2
                                  ? 'bg-amber-400'
                                  : 'bg-green-500'
                              : 'bg-slate-200'
                          }`}
                          aria-hidden
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Password strength:{' '}
                      <span
                        className={
                          strength.level === 1
                            ? 'text-red-600'
                            : strength.level === 2
                              ? 'text-amber-600'
                              : 'text-green-600'
                        }
                      >
                        {strength.label}
                      </span>
                    </p>
                  </div>
                )}
              </div>
              <Input
                id="signup-confirm"
                label="Confirm password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
                error={touched.confirmPassword ? errors.confirmPassword : undefined}
                autoComplete="new-password"
              />
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    onBlur={() => setTouched((t) => ({ ...t, agreeTerms: true }))}
                    className="mt-1 size-4 rounded border-slate-300 text-coinbase-blue focus:ring-coinbase-blue"
                    aria-invalid={touched.agreeTerms && errors.agreeTerms}
                  />
                  <span className="text-sm text-slate-700">
                    I agree to the{' '}
                    <Link to="#" className="font-semibold text-coinbase-blue hover:underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="#" className="font-semibold text-coinbase-blue hover:underline">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {touched.agreeTerms && errors.agreeTerms && (
                  <p className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors.agreeTerms}
                  </p>
                )}
              </div>
              <Button type="submit" fullWidth loading={submitting}>
                Create Account
              </Button>
            </form>
            <p className="mt-4 text-center text-xs text-slate-500">
              Demo app – do not use your real password
            </p>
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-coinbase-blue hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </PageContainer>
    </section>
  )
}

export default SignUp
