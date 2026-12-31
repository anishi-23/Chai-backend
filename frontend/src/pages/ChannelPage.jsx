import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, Loader2, Mail, Radio, Search, Tv, UserCheck, Users } from 'lucide-react'
import { WorkspaceShell } from '../components/WorkspaceShell'
import { Avatar } from '../components/Avatar'
import { useAuth } from '../context/AuthContext'
import { userApi } from '../lib/api'

export function ChannelPage() {
  const { username: routeUsername } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated, recordActivity } = useAuth()

  const activeUsername = routeUsername || user?.username || ''
  const [query, setQuery] = useState(activeUsername)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    setQuery(activeUsername)
  }, [activeUsername])

  useEffect(() => {
    if (!activeUsername || !isAuthenticated) {
      setProfile(null)
      return
    }

    let cancelled = false
    const run = async () => {
      setLoading(true)
      setError('')
      try {
        const res = await userApi.getChannelProfile(activeUsername)
        if (!cancelled) {
          setProfile(res?.data || null)
          recordActivity({
            kind: 'channel',
            color: '#a78bfa',
            title: `Viewed @${activeUsername}`,
            meta: `GET /c/${activeUsername}`,
          })
        }
      } catch (err) {
        if (!cancelled) {
          setProfile(null)
          setError(err.message || 'Unable to load channel profile.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [activeUsername, isAuthenticated, recordActivity])

  const handleLookup = (e) => {
    e.preventDefault()
    const clean = query.trim().replace(/^@/, '')
    if (!clean) return
    navigate(`/c/${encodeURIComponent(clean)}`)
  }

  const inspector = (
    <div className="p-5 flex flex-col gap-6">
      <div className="flex items-center gap-3.5 pt-2">
        <Avatar
          src={profile?.avatar || (activeUsername === user?.username ? user?.avatar : '')}
          name={profile?.fullname || activeUsername || 'Channel'}
          size={58}
          glow
        />
        <div className="min-w-0">
          <div className="font-display text-base font-semibold text-white truncate">
            {profile?.fullname || (activeUsername ? `@${activeUsername}` : 'Channel Inspector')}
          </div>
          <div className="text-[10.5px] uppercase tracking-[0.1em] text-[#8d8881]">
            {profile?.username ? `@${profile.username}` : 'GET /c/:username'}
          </div>
        </div>
      </div>

      <div>
        <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a]">
          Subscription Status
        </div>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#93c5fd]">
          <Radio className="h-3 w-3" />
          <span>
            {profile ? (profile.isSubscribed ? 'Subscribed' : 'Not Subscribed') : 'Awaiting Data'}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-[11px]">
        <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a] mb-2">
          Channel Properties
        </div>
        <div className="flex justify-between">
          <span className="text-[#7d7872]">SUBSCRIBERS</span>
          <span className="text-white font-semibold">{profile?.subscribersCount ?? '—'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#7d7872]">SUBSCRIBING</span>
          <span className="text-white font-semibold">{profile?.channelsSubscribedTo ?? '—'}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#7d7872]">EMAIL</span>
          <span className="text-white truncate">{profile?.email || '—'}</span>
        </div>
      </div>
    </div>
  )

  return (
    <WorkspaceShell title={activeUsername ? `Channel · @${activeUsername}` : 'Channels'} inspector={inspector}>
      <div className="space-y-6">
        {/* Search Bar */}
        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6d6963]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter any channel username (e.g. hitesh)..."
              className="w-full rounded-xl border border-white/[0.1] bg-[#0a0a0c] pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/60 focus:ring-2 focus:ring-[#d9a066]/20"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0a0a0b] hover:bg-[#f2ede4] transition shrink-0"
          >
            Lookup
          </button>
        </form>

        {!isAuthenticated && (
          <div className="rounded-2xl border border-[#d9a066]/25 bg-[#d9a066]/10 p-5 flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#f7e7cf]">
              <code className="font-mono">GET /api/v1/users/c/:username</code> is protected by{' '}
              <strong>verifyJWT</strong>. Sign in to fetch live channel profiles.
            </div>
            <Link
              to="/login"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0a0a0b] shrink-0"
            >
              Sign In
            </Link>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center py-16 text-sm text-[#9b968e] gap-2.5">
            <Loader2 className="h-4 w-4 animate-spin text-[#d9a066]" />
            <span>Loading channel @{activeUsername}...</span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-rose-200">
              <AlertCircle className="h-4 w-4 text-rose-400" />
              <span>Channel request returned an error</span>
            </div>
            <p className="text-xs text-rose-200/85 font-mono break-all">{error}</p>
            <p className="text-[11px] text-[#b4afa7] pt-1">
              Note: the backend&rsquo;s <code>getUserChannelProfile</code> aggregation currently has
              a few field typos (<code>localFeild</code> / <code>$subscribers.subscriber</code> /{' '}
              <code>from: &quot;subscription&quot;</code>). Because backend files are kept untouched,
              live errors from that endpoint are surfaced here transparently.
            </p>
          </div>
        )}

        {!loading && profile && (
          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#141416]">
            <div className="h-44 relative overflow-hidden">
              {profile.coverImage && profile.coverImage.trim() ? (
                <img
                  src={profile.coverImage}
                  alt={profile.fullname}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      'radial-gradient(65% 100% at 80% 10%, rgba(217,154,84,0.5) 0%, rgba(196,106,150,0.28) 42%, #111012 100%)',
                  }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-[#141416]/35 to-transparent" />
            </div>

            <div className="px-6 pb-6 -mt-12 relative">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex items-end gap-4">
                  <Avatar src={profile.avatar} name={profile.fullname} size={84} glow />
                  <div className="pb-1">
                    <h2 className="font-display text-2xl font-bold text-white">
                      {profile.fullname}
                    </h2>
                    <p className="text-xs text-[#9b968e]">@{profile.username}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold ${
                    profile.isSubscribed
                      ? 'bg-[#d9a066]/15 text-[#f2c98a] border border-[#d9a066]/40'
                      : 'bg-white text-[#0a0a0b]'
                  }`}
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>{profile.isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
                </span>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <Users className="h-4 w-4 text-[#d9a066] mb-2" />
                  <div className="font-display text-2xl font-bold text-white">
                    {profile.subscribersCount ?? 0}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-[#7d7872]">
                    Subscribers
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                  <Tv className="h-4 w-4 text-[#60a5fa] mb-2" />
                  <div className="font-display text-2xl font-bold text-white">
                    {profile.channelsSubscribedTo ?? 0}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-[#7d7872]">
                    Subscribed To
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 min-w-0">
                  <Mail className="h-4 w-4 text-[#a78bfa] mb-2" />
                  <div className="text-xs font-medium text-white truncate mt-2">
                    {profile.email || 'Hidden'}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.12em] text-[#7d7872] mt-1">
                    Contact
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {!loading && !profile && !error && isAuthenticated && (
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-10 text-center">
            <Tv className="mx-auto h-8 w-8 text-[#d9a066] opacity-75" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">
              Search for a channel
            </h3>
            <p className="mt-1 text-xs text-[#8d8881]">
              Enter any creator&rsquo;s username above to load their profile from{' '}
              <code>/api/v1/users/c/:username</code>.
            </p>
          </div>
        )}
      </div>
    </WorkspaceShell>
  )
}
