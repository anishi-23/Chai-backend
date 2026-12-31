import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Camera,
  Check,
  Copy,
  ImagePlus,
  Loader2,
  LogOut,
  RefreshCw,
  Save,
  ShieldCheck,
  Upload,
  UserCog,
} from 'lucide-react'
import { WorkspaceShell } from '../components/WorkspaceShell'
import { Avatar } from '../components/Avatar'
import { useAuth } from '../context/AuthContext'
import { userApi } from '../lib/api'

const TABS = [
  { id: 'account', label: 'Account', icon: UserCog, to: '/settings/account' },
  { id: 'media', label: 'Avatar & Cover', icon: Upload, to: '/settings/media' },
  { id: 'security', label: 'Security & JWT', icon: ShieldCheck, to: '/settings/security' },
]

export function SettingsPage() {
  const { section = 'account' } = useParams()
  const navigate = useNavigate()
  const {
    user,
    tokens,
    isAuthenticated,
    syncUser,
    notify,
    recordActivity,
    refreshSession,
    logout,
  } = useAuth()

  // Account form state (PATCH /update-account expects fullName & email)
  const [fullName, setFullName] = useState(user?.fullname || user?.fullName || '')
  const [email, setEmail] = useState(user?.email || '')
  const [savingAccount, setSavingAccount] = useState(false)
  const [accountErr, setAccountErr] = useState('')

  // Media upload state (PATCH /avatar and PATCH /cover-image)
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [uploadingAvatar, setUploadingAvatar] = useState(false)

  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState('')
  const [uploadingCover, setUploadingCover] = useState(false)
  const [mediaErr, setMediaErr] = useState('')

  // Security state (POST /change-password, /refresh-token, /logout)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [changingPw, setChangingPw] = useState(false)
  const [secErr, setSecErr] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setFullName(user?.fullname || user?.fullName || '')
    setEmail(user?.email || '')
  }, [user])

  const handleAccountSave = async (e) => {
    e.preventDefault()
    setAccountErr('')
    if (!fullName.trim() || !email.trim()) {
      setAccountErr('Both fullName and email are required.')
      return
    }
    setSavingAccount(true)
    try {
      const res = await userApi.updateAccountDetails({ fullName: fullName.trim(), email: email.trim() })
      const updated = res?.data && res.data._id ? res.data : { ...user, fullname: fullName.trim(), email: email.trim() }
      syncUser(updated)
      recordActivity({
        kind: 'profile',
        color: '#34d399',
        title: 'Updated account details',
        meta: 'PATCH /update-account',
      })
      notify('Account details saved.')
    } catch (err) {
      setAccountErr(err.message || 'Could not update account details.')
    } finally {
      setSavingAccount(false)
    }
  }

  const handleAvatarUpload = async () => {
    if (!avatarFile) return
    setMediaErr('')
    setUploadingAvatar(true)
    try {
      const res = await userApi.updateAvatar(avatarFile)
      if (res?.data?._id) syncUser(res.data)
      setAvatarFile(null)
      recordActivity({
        kind: 'media',
        color: '#d9a066',
        title: 'Updated profile avatar',
        meta: 'PATCH /avatar',
      })
      notify('Avatar updated successfully!')
    } catch (err) {
      setMediaErr(err.message || 'Avatar upload failed.')
    } finally {
      setUploadingAvatar(false)
    }
  }

  const handleCoverUpload = async () => {
    if (!coverFile) return
    setMediaErr('')
    setUploadingCover(true)
    try {
      const res = await userApi.updateCoverImage(coverFile)
      if (res?.data?._id) syncUser(res.data)
      setCoverFile(null)
      recordActivity({
        kind: 'media',
        color: '#d9a066',
        title: 'Updated channel cover image',
        meta: 'PATCH /cover-image',
      })
      notify('Cover image updated successfully!')
    } catch (err) {
      setMediaErr(err.message || 'Cover image upload failed.')
    } finally {
      setUploadingCover(false)
    }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    setSecErr('')
    if (!oldPassword || !newPassword) {
      setSecErr('Enter both your current password and new password.')
      return
    }
    setChangingPw(true)
    try {
      await userApi.changePassword({ oldPassword, newPassword })
      setOldPassword('')
      setNewPassword('')
      recordActivity({
        kind: 'security',
        color: '#f87171',
        title: 'Changed account password',
        meta: 'POST /change-password',
      })
      notify('Password updated securely.')
    } catch (err) {
      setSecErr(err.message || 'Password change failed.')
    } finally {
      setChangingPw(false)
    }
  }

  const handleRefresh = async () => {
    setSecErr('')
    setRefreshing(true)
    try {
      await refreshSession()
    } catch (err) {
      setSecErr(err.message || 'Could not refresh token.')
    } finally {
      setRefreshing(false)
    }
  }

  const handleCopyToken = async () => {
    if (!tokens.accessToken) return
    await navigator.clipboard.writeText(tokens.accessToken)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const handleSignOut = async () => {
    await logout()
    navigate('/login')
  }

  const maskedToken = tokens.accessToken
    ? `${tokens.accessToken.slice(0, 18)}••••••${tokens.accessToken.slice(-12)}`
    : 'No active access token'

  return (
    <WorkspaceShell title="Settings">
      <div className="space-y-6">
        {/* Animated Sub-Tab Bar */}
        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#0a0a0c] p-1">
          {TABS.map((tab) => {
            const Icon = tab.icon
            const active = section === tab.id
            return (
              <Link
                key={tab.id}
                to={tab.to}
                className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  active ? 'text-white' : 'text-[#8d8881] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="settings-tab-pill"
                    className="absolute inset-0 rounded-lg bg-white/[0.1] border border-white/[0.08] -z-10"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </Link>
            )
          })}
        </div>

        {!isAuthenticated && (
          <div className="rounded-2xl border border-[#d9a066]/25 bg-[#d9a066]/10 p-5 flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#f7e7cf]">
              Sign in first to call protected account, media, and security routes.
            </div>
            <Link
              to="/login"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0a0a0b] shrink-0"
            >
              Sign In
            </Link>
          </div>
        )}

        {/* ACCOUNT DETAILS TAB */}
        {section === 'account' && (
          <form
            onSubmit={handleAccountSave}
            className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 space-y-5"
          >
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#34d399]">
                PATCH /api/v1/users/update-account
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-white">Account Details</h2>
              <p className="mt-1 text-xs text-[#8d8881]">
                Update your display name (<code>fullName</code>) and email address.
              </p>
            </div>

            {accountErr && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{accountErr}</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d9a066]/60"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d9a066]/60"
                />
              </div>
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="submit"
                disabled={savingAccount || !isAuthenticated}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#0a0a0b] hover:bg-[#f2ede4] transition disabled:opacity-50"
              >
                {savingAccount ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        )}

        {/* AVATAR & COVER TAB */}
        {section === 'media' && (
          <div className="space-y-5">
            {mediaErr && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{mediaErr}</span>
              </div>
            )}

            {/* Avatar card */}
            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 space-y-4">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#d9a066]">
                PATCH /api/v1/users/avatar
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  <Avatar
                    src={avatarPreview || user?.avatar}
                    name={user?.fullname || user?.username || 'U'}
                    size={76}
                    glow
                  />
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">Profile Avatar</h3>
                    <p className="text-xs text-[#8d8881]">Multipart single upload field: <code>avatar</code></p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.1] transition">
                    <Camera className="h-3.5 w-3.5 text-[#f2c98a]" />
                    <span>Choose File</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0]
                        if (!f) return
                        setAvatarFile(f)
                        setAvatarPreview(URL.createObjectURL(f))
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleAvatarUpload}
                    disabled={!avatarFile || uploadingAvatar || !isAuthenticated}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0a0a0b] disabled:opacity-40 transition"
                  >
                    {uploadingAvatar && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>Upload</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Cover Image card */}
            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 space-y-4">
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#d9a066]">
                PATCH /api/v1/users/cover-image
              </div>
              <div className="h-36 w-full overflow-hidden rounded-xl border border-dashed border-white/[0.15] bg-[#0a0a0c] relative flex items-center justify-center">
                {coverPreview || (user?.coverImage && user.coverImage.trim()) ? (
                  <img
                    src={coverPreview || user.coverImage}
                    alt="Cover preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center text-xs text-[#7d7872]">
                    <ImagePlus className="mx-auto h-6 w-6 text-[#d9a066] mb-1.5" />
                    No cover image uploaded yet
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#8d8881]">Multipart single upload field: <code>coverImage</code></p>
                <div className="flex items-center gap-2.5">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.1] transition">
                    <ImagePlus className="h-3.5 w-3.5 text-[#f2c98a]" />
                    <span>Select Banner</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0]
                        if (!f) return
                        setCoverFile(f)
                        setCoverPreview(URL.createObjectURL(f))
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={handleCoverUpload}
                    disabled={!coverFile || uploadingCover || !isAuthenticated}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0a0a0b] disabled:opacity-40 transition"
                  >
                    {uploadingCover && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>Upload Cover</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECURITY & JWT TAB */}
        {section === 'security' && (
          <div className="space-y-5">
            {secErr && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{secErr}</span>
              </div>
            )}

            <form
              onSubmit={handleChangePassword}
              className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 space-y-4"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#f87171]">
                POST /api/v1/users/change-password
              </div>
              <h2 className="font-display text-lg font-bold text-white">Change Password</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white outline-none focus:border-[#d9a066]/60"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9a9690] mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New strong password"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] px-4 py-3 text-sm text-white outline-none focus:border-[#d9a066]/60"
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={changingPw || !isAuthenticated}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0a0a0b] disabled:opacity-40 transition"
                >
                  {changingPw && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Update Password</span>
                </button>
              </div>
            </form>

            {/* Token Refresh + Logout */}
            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#f59e0b]">
                    POST /refresh-token · POST /logout
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">Active JWT Session</h3>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0a0a0c] px-4 py-3">
                <code className="text-xs text-[#e8b87d] truncate">{maskedToken}</code>
                <button
                  type="button"
                  onClick={handleCopyToken}
                  disabled={!tokens.accessToken}
                  className="shrink-0 text-[#8d8881] hover:text-white transition disabled:opacity-40"
                  title="Copy access token"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={refreshing || !tokens.refreshToken}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-4 py-2 text-xs font-semibold text-[#fde68a] hover:bg-[#f59e0b]/20 transition disabled:opacity-40"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  <span>Refresh Access Token</span>
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </WorkspaceShell>
  )
}
