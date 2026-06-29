import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { Eye, EyeOff, Sparkles } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { PERSONAS, DEMO_PASSWORD } from '../mock/personas'

const INPUT_CLASS = 'h-10 w-full rounded border hairline bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#c7cdf9] focus:ring-4 focus:ring-[#eef2ff]'

function LoginPage() {
  const { persona, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (persona) {
    return <Navigate to="/dashboard" replace />
  }

  const handleQuickAccess = (account) => {
    setEmail(account.email)
    setPassword(DEMO_PASSWORD)
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    const match = PERSONAS.find((account) => account.email.toLowerCase() === email.trim().toLowerCase())
    if (!match || password !== DEMO_PASSWORD) {
      setLoading(false)
      setError('Invalid email or password. Use one of the demo accounts below.')
      return
    }

    login(match.id)
    navigate(match.route)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafb] p-4">
      <div className="w-full max-w-md">
        <Card className="surface-card p-8">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded bg-[#6366f1]">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-[15px] font-semibold leading-none tracking-tight text-slate-900">Alpha</h1>
              <p className="mt-1 text-[12px] text-slate-400">Ascend Capital AMC</p>
            </div>
          </div>

          <div className="mt-7">
            <h2 className="text-[20px] font-semibold tracking-tight text-slate-900">Sign in to your account</h2>
            <p className="mt-1 text-sm text-slate-500">Kaara &mdash; Internal Platform</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya.patel@example.com"
                autoComplete="email"
                required
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-[13px] font-medium text-slate-600">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                  autoComplete="current-password"
                  required
                  className={`${INPUT_CLASS} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <Chip size="sm" variant="soft" color="danger">{error}</Chip>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-11 w-full items-center justify-center rounded bg-indigo-600 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-7 border-t hairline pt-6">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Quick Access &mdash; Demo Accounts (password: {DEMO_PASSWORD})
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {PERSONAS.map((account) => (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => handleQuickAccess(account)}
                  className="flex h-9 w-full items-center justify-center rounded border hairline bg-white text-[13px] font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                  {account.shortLabel}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Click a role to auto-fill credentials, then press Sign in.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default LoginPage
