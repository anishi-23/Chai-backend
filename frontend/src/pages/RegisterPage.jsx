import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  Camera,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Sparkles,
  UserPlus,
} from 'lucide-react'
import { FloatingNavbar } from '../components/FloatingNavbar'
import { PageTransition } from '../components/PageTransition'
import { useAuth } from '../context/AuthContext'

function getPasswordStrength(pw) {
  let score = 0
  if (pw.length >= 6) score += 1
  if (pw.length >= 10) score += 1
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1
  if (/[^A-Za-z0-9]/.test(pw)) score += 1
  return score
}

const STRENGTH_LABELS = ['Too short', 'Weak', 'Fair', 'Strong', 'Excellent']
const STRENGTH_COLORS = ['#ef4444', '#f97316', '#eab308', '#34d399', '#60a5fa']

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [fullname, setFullname] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const strength = getPasswordStrength(password)

  const handleFile = (file, kind) => {
    if (!file) return
    const url = URL.createObjectURL(file)
    if (kind === 'avatar') {
      setAvatarFile(file)
      setAvatarPreview(url)
    } else {
      setCoverFile(file)
      setCoverPreview(url)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!fullname.trim() || !username.trim() || !email.trim() || !password) {
      setError('All text fields are required.')
      return
    }
    if (!avatarFile) {
      setError('Please upload an avatar image — it is required by the backend.')
      return
    }

    const fd = new FormData()
    fd.append('fullname', fullname.trim())
    fd.append('username', username.trim().toLowerCase())
    fd.append('email', email.trim())
    fd.append('password', password)
    fd.append('avatar', avatarFile)
    if (coverFile) {
      fd.append('coverImage', coverFile)
    }

    setSubmitting(true)
    try {
      await register(fd)
      navigate('/login')
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageTransition className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0b] mesh-grain flex flex-col">
      <FloatingNavbar variant="dark" />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(46% 42% at 22% 20%, rgba(217,154,84,0.18) 0%, transparent 72%), radial-gradient(42% 38% at 82% 84%, rgba(196,106,150,0.14) 0%, transparent 74%)',
        }}
      />

      <main className="relative z-10 flex-1 flex items-center justify-center px-5 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[600px] rounded-3xl border border-white/[0.11] bg-[#111113]/88 p-6 sm:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.75),0_0_60px_rgba(217,160,102,0.1)] backdrop-blur-2xl"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d9a066]/30 bg-[#d9a066]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f2c98a]">
            <Sparkles className="h-3 w-3" />
            <span>POST /api/v1/users/register</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white">
            Create your identity.
          </h1>
          <p className="mt-2 text-sm text-[#9a9690]">
            Upload your avatar (required) and an optional cover banner to join the ProfileHub network.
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Cover + Avatar Upload Preview */}
            <div className="relative">
              <label className="group relative flex h-32 w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/[0.16] bg-[#0a0a0c] transition hover:border-[#d9a066]/50">
                {coverPreview ? (
                  <img
                    src={coverPreview}
                    alt="Cover preview"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5 text-xs text-[#7d7872]">
                    <ImagePlus className="h-5 w-5 text-[#d9a066]" />
                    <span>Upload cover image (optional)</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0], 'cover')}
                />
              </label>

              {/* Overlapping Circular Avatar Picker */}
              <label className="group absolute -bottom-8 left-5 flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-[#d9a066]/80 bg-[#171614] shadow-[0_0_24px_rgba(217,160,102,0.35)] transition hover:scale-105">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar preview" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center text-[9px] font-semibold uppercase tracking-wider text-[#f2c98a]">
                    <Camera className="h-4 w-4 mb-0.5" />
                    <span>Avatar*</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0], 'avatar')}
                />
              </label>
            </div>

            <div className="pt-8 grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-fullname"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2"
                >
                  Full Name
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  placeholder="Clarisse Moreau"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/60 focus:ring-2 focus:ring-[#d9a066]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-username"
                  className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2"
                >
                  Username
                </label>
                <input
                  id="reg-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))}
                  placeholder="clarisse"
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/60 focus:ring-2 focus:ring-[#d9a066]/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2"
              >
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="clarisse@profilehub.app"
                className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/60 focus:ring-2 focus:ring-[#d9a066]/20"
              />
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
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
              {password && (
                <div className="mt-2.5 flex items-center gap-2.5">
                  <div className="flex flex-1 gap-1">
                    {[0, 1, 2, 3].map((idx) => (
                      <span
                        key={idx}
                        className="h-1 flex-1 rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor:
                            idx < strength ? STRENGTH_COLORS[strength] : 'rgba(255,255,255,0.08)',
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: STRENGTH_COLORS[strength] }}
                  >
                    {STRENGTH_LABELS[strength]}
                  </span>
                </div>
              )}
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
                      <span>Uploading &amp; Creating Account</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-3.5 w-3.5" />
                      <span>Create ProfileHub Account</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-[#8d8881]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#e8b87d] hover:text-[#f7d8a8] transition">
              Sign in instead
            </Link>
          </p>
        </motion.div>
      </main>
    </PageTransition>
  )
}
