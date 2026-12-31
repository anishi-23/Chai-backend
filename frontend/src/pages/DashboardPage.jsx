import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Tv,
  Upload,
  UserCog,
  UserPlus,
} from 'lucide-react'
import { WorkspaceShell } from '../components/WorkspaceShell'
import { Avatar, formatDuration, formatRelativeTime, formatViews } from '../components/Avatar'
import { useAuth } from '../context/AuthContext'
import { BACKEND_ROUTES, userApi } from '../lib/api'

export function DashboardPage() {
  const { user, isAuthenticated, fetchCurrentUser, refreshSession, notify } = useAuth()
  const [history, setHistory] = useState([])
  const [historyError, setHistoryError] = useState('')
  const [loading, setLoading] = useState(false)

  const loadWorkspace = async () => {
    if (!isAuthenticated) return
    setLoading(true)
    setHistoryError('')
    try {
      await fetchCurrentUser()
      const res = await userApi.getWatchHistory()
      setHistory(Array.isArray(res?.data) ? res.data : [])
    } catch (err) {
      setHistoryError(err.message || 'Could not load watch history.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadWorkspace()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated])

  const handleRefreshToken = async () => {
    try {
      await refreshSession()
    } catch (err) {
      notify(err.message || 'Could not refresh token.', 'error')
    }
  }

  return (
    <WorkspaceShell
      title="Home"
      headerActions={
        <>
          {isAuthenticated && (
            <button
              type="button"
              onClick={handleRefreshToken}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-[#e8e5df] hover:bg-white/[0.09] transition"
              title="POST /api/v1/users/refresh-token"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh Token</span>
            </button>
          )}
          <button
            type="button"
            onClick={loadWorkspace}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-[#d9a066] hover:bg-white/[0.09] transition"
          >
            <Sparkles className="h-3 w-3" />
            <span>Sync</span>
          </button>
        </>
      }
    >
      <div className="space-y-7">
        {/* Welcome / Auth banner */}
        {!isAuthenticated ? (
          <div className="rounded-2xl border border-[#d9a066]/25 bg-gradient-to-br from-[#d9a066]/14 via-[#151412] to-[#0f0e0d] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f2c98a]">
                ProfileHub Workspace · Preview Mode
              </div>
              <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                Sign in to unlock live backend data
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#a19d96] max-w-md">
                Authenticate against <code className="text-[#f2c98a]">POST /api/v1/users/login</code>{' '}
                to sync your profile, watch history, channel lookups, and uploads.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                to="/login"
                className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0a0a0b] hover:bg-[#f2ede4] transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.1] transition"
              >
                Register
              </Link>
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141416]">
            <div className="h-28 w-full relative overflow-hidden">
              {user?.coverImage && user.coverImage.trim() ? (
                <img
                  src={user.coverImage}
                  alt="Cover"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(60% 100% at 85% 20%, rgba(217,154,84,0.45) 0%, rgba(196,106,150,0.2) 45%, #121110 100%)',
                  }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-[#141416]/40 to-transparent" />
            </div>
            <div className="px-5 pb-5 -mt-9 relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <Avatar src={user?.avatar} name={user?.fullname || user?.username} size={68} glow />
                <div className="pb-1">
                  <h2 className="font-display text-xl font-bold text-white leading-tight">
                    {user?.fullname || user?.username}
                  </h2>
                  <p className="text-xs text-[#9b968e]">
                    @{user?.username} · {user?.email}
                  </p>
                </div>
              </div>
              <Link
                to={`/c/${user?.username}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white hover:bg-white/[0.12] transition w-fit"
              >
                <Tv className="h-3.5 w-3.5 text-[#f2c98a]" />
                <span>View Channel</span>
              </Link>
            </div>
          </div>
        )}

        {/* Quick Actions Grid covering all route groups */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d6963]">
              Now · Quick Route Actions
            </span>
            <Link
              to="/routes"
              className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#60a5fa] hover:text-[#93c5fd] transition"
            >
              All {BACKEND_ROUTES.length} routes ↑
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {[
              {
                to: '/settings/account',
                icon: UserCog,
                color: '#34d399',
                title: 'Update Account Details',
                sub: 'PATCH /update-account',
              },
              {
                to: '/settings/media',
                icon: Upload,
                color: '#d9a066',
                title: 'Avatar & Cover Media',
                sub: 'PATCH /avatar · /cover-image',
              },
              {
                to: '/settings/security',
                icon: ShieldCheck,
                color: '#f87171',
                title: 'Password & JWT Session',
                sub: 'POST /change-password · /logout',
              },
              {
                to: '/channel',
                icon: Tv,
                color: '#a78bfa',
                title: 'Inspect Channel Profile',
                sub: 'GET /c/:username',
              },
            ].map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="mesh-glass-card group flex items-center gap-3.5 rounded-xl p-3.5"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${card.color}1e`, color: card.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-white group-hover:text-[#f2c98a] transition truncate">
                      {card.title}
                    </div>
                    <div className="text-[10.5px] font-mono text-[#7d7872] truncate">{card.sub}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-[#5c5852] transition group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              )
            })}
          </div>
        </div>

        {/* Watch History Feed Section matching Image 5 timeline rows */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d6963]">
              Recent · Watch History
            </span>
            <Link
              to="/history"
              className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#d9a066] hover:text-[#f2c98a] transition"
            >
              Open History →
            </Link>
          </div>

          {historyError ? (
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-4 text-xs text-rose-200">
              {historyError}
            </div>
          ) : history.length > 0 ? (
            <div className="space-y-2">
              {history.slice(0, 5).map((video) => (
                <Link
                  key={video._id}
                  to="/history"
                  className="flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 hover:bg-white/[0.05] hover:border-[#d9a066]/30 transition"
                >
                  <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-[#1c1a17]">
                    {video.thumbnail && (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-[9px] font-mono text-white">
                      {formatDuration(video.duration)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-white truncate">
                      {video.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#8d8881] truncate">
                      {video.owner?.fullname || video.owner?.username || 'Creator'} ·{' '}
                      {formatViews(video.views)} views
                    </div>
                  </div>
                  <span className="text-[11px] text-[#6d6963] shrink-0">
                    {formatRelativeTime(video.createdAt)}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 flex items-center gap-3.5 text-xs text-[#8d8881]">
              <Clock className="h-4 w-4 text-[#d9a066] shrink-0" />
              <span>
                {isAuthenticated
                  ? 'Your watch history is empty right now. Videos added to your watchHistory array will appear in this timeline automatically.'
                  : 'Sign in to inspect your personal watch history from GET /api/v1/users/history.'}
              </span>
            </div>
          )}
        </div>

        {/* Auth quick links row when unauthenticated */}
        {!isAuthenticated && (
          <div className="grid sm:grid-cols-2 gap-2.5">
            <Link
              to="/login"
              className="mesh-glass-card flex items-center gap-3 rounded-xl p-3.5"
            >
              <KeyRound className="h-4 w-4 text-[#60a5fa]" />
              <div>
                <div className="text-xs font-semibold text-white">Sign In</div>
                <div className="text-[10.5px] font-mono text-[#7d7872]">POST /login</div>
              </div>
            </Link>
            <Link
              to="/register"
              className="mesh-glass-card flex items-center gap-3 rounded-xl p-3.5"
            >
              <UserPlus className="h-4 w-4 text-[#d9a066]" />
              <div>
                <div className="text-xs font-semibold text-white">Create Account</div>
                <div className="text-[10.5px] font-mono text-[#7d7872]">POST /register</div>
              </div>
            </Link>
          </div>
        )}
      </div>
    </WorkspaceShell>
  )
}
