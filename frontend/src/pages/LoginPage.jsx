import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertCircle, ArrowRight, Eye, EyeOff, KeyRound, Loader2, Radio } from 'lucide-react'
import { FloatingNavbar } from '../components/FloatingNavbar'
import { PageTransition } from '../components/PageTransition'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!identifier.trim() || !password) {
      setError('Please enter your username or email and password.')
      return
    }
    setSubmitting(true)
    try {
      await login({ identifier, password })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageTransition className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0b] mesh-grain flex flex-col">
      <FloatingNavbar variant="dark" />

      {/* Warm golden ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(45% 42% at 78% 18%, rgba(217,154,84,0.2) 0%, transparent 72%), radial-gradient(40% 38% at 18% 82%, rgba(196,106,150,0.14) 0%, transparent 74%)',
        }}
      />

      <main className="relative z-10 flex-1 flex items-center justify-center px-5 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[440px] rounded-3xl border border-white/[0.11] bg-[#111113]/88 p-7 sm:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.75),0_0_60px_rgba(217,160,102,0.1)] backdrop-blur-2xl"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d9a066]/30 bg-[#d9a066]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f2c98a]">
            <Radio className="h-3 w-3" />
            <span>POST /api/v1/users/login</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white">
            Welcome back.
          </h1>
          <p className="mt-2 text-sm text-[#9a9690]">
            Sign in with your username or email to open your ProfileHub workspace.
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2"
              >
                Username or Email
              </label>
              <input
                id="login-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="you@domain.com or creatorname"
                className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/60 focus:ring-2 focus:ring-[#d9a066]/20"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="login-password"
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690]"
                >
                  Password
                </label>
                <span className="text-[11px] text-[#6d6963]">Secured with JWT</span>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] pl-4 pr-11 py-3 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/60 focus:ring-2 focus:ring-[#d9a066]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6d6963] hover:text-white transition"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="mesh-hero-cta w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="mesh-hero-cta-inner w-full justify-center">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Signing In</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>Sign In to ProfileHub</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-[#8d8881]">
            New to ProfileHub?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#e8b87d] hover:text-[#f7d8a8] transition"
            >
              Create an account
            </Link>
          </p>
        </motion.div>
      </main>
    </PageTransition>
  )
}
