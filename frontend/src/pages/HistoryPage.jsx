import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Clock, Eye, Loader2, Play, RefreshCw, Search } from 'lucide-react'
import { WorkspaceShell } from '../components/WorkspaceShell'
import { Avatar, formatDuration, formatRelativeTime, formatViews } from '../components/Avatar'
import { useAuth } from '../context/AuthContext'
import { userApi } from '../lib/api'

export function HistoryPage() {
  const { isAuthenticated, recordActivity } = useAuth()
  const [videos, setVideos] = useState([])
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadHistory = async () => {
    if (!isAuthenticated) return
    setLoading(true)
    setError('')
    try {
      const res = await userApi.getWatchHistory()
      const list = Array.isArray(res?.data) ? res.data : []
      setVideos(list)
      setSelected(list[0] || null)
      recordActivity({
        kind: 'history',
        color: '#a78bfa',
        title: `Loaded ${list.length} watch history item(s)`,
        meta: 'GET /api/v1/users/history',
      })
    } catch (err) {
      setError(err.message || 'Could not fetch watch history.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHistory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated])

  const filtered = videos.filter((v) => {
    const q = filter.trim().toLowerCase()
    if (!q) return true
    return (
      (v.title || '').toLowerCase().includes(q) ||
      (v.description || '').toLowerCase().includes(q) ||
      (v.owner?.username || '').toLowerCase().includes(q)
    )
  })

  const inspector = selected ? (
    <div className="p-5 space-y-5">
      <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-black relative aspect-video">
        {selected.thumbnail ? (
          <img src={selected.thumbnail} alt={selected.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#d9a066]">
            <Play className="h-8 w-8" />
          </div>
        )}
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-mono text-white">
          {formatDuration(selected.duration)}
        </span>
      </div>

      <div>
        <h3 className="font-display text-base font-semibold text-white leading-snug">
          {selected.title}
        </h3>
        <p className="mt-2 text-xs text-[#9b968e] leading-relaxed">{selected.description}</p>
      </div>

      {selected.owner && (
        <Link
          to={`/c/${selected.owner.username}`}
          className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 hover:border-[#d9a066]/40 transition"
        >
          <Avatar src={selected.owner.avatar} name={selected.owner.fullname || selected.owner.username} size={36} glow />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">
              {selected.owner.fullname || selected.owner.username}
            </div>
            <div className="text-[10.5px] text-[#8d8881]">@{selected.owner.username}</div>
          </div>
        </Link>
      )}

      <div className="pt-3 border-t border-white/[0.08] space-y-2 text-[11px]">
        <div className="flex justify-between">
          <span className="text-[#7d7872]">VIEWS</span>
          <span className="text-white">{formatViews(selected.views)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#7d7872]">DURATION</span>
          <span className="text-white">{formatDuration(selected.duration)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#7d7872]">PUBLISHED</span>
          <span className="text-white">{formatRelativeTime(selected.createdAt)}</span>
        </div>
      </div>

      {selected.videoFile && (
        <a
          href={selected.videoFile}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2 text-xs font-semibold text-[#0a0a0b] hover:bg-[#f2ede4] transition"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Open Video Stream</span>
        </a>
      )}
    </div>
  ) : null

  return (
    <WorkspaceShell
      title="Watch History"
      inspector={inspector}
      headerActions={
        <button
          type="button"
          onClick={loadHistory}
          disabled={!isAuthenticated || loading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-[#e8e5df] hover:bg-white/[0.09] transition disabled:opacity-40"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      }
    >
      <div className="space-y-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6d6963]" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter watch history by title or creator..."
            className="w-full rounded-xl border border-white/[0.09] bg-[#0a0a0c] pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#5c5852] outline-none transition focus:border-[#d9a066]/55"
          />
        </div>

        {!isAuthenticated && (
          <div className="rounded-2xl border border-[#d9a066]/25 bg-[#d9a066]/10 p-5 flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#f7e7cf]">
              <code className="font-mono">GET /api/v1/users/history</code> requires authentication.
              Sign in to view your history.
            </div>
            <Link
              to="/login"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0a0a0b] shrink-0"
            >
              Sign In
            </Link>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-16 text-sm text-[#9b968e] gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-[#d9a066]" />
            <span>Fetching watch history...</span>
          </div>
        ) : filtered.length > 0 ? (
          <div className="space-y-2.5">
            {filtered.map((video) => {
              const active = selected?._id === video._id
              return (
                <button
                  key={video._id}
                  type="button"
                  onClick={() => setSelected(video)}
                  className={`w-full text-left flex flex-col sm:flex-row gap-4 rounded-2xl border p-3.5 transition-all duration-250 ${
                    active
                      ? 'border-[#d9a066]/45 bg-white/[0.06]'
                      : 'border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.045]'
                  }`}
                >
                  <div className="relative h-28 sm:h-20 sm:w-36 shrink-0 overflow-hidden rounded-xl bg-[#1c1a17]">
                    {video.thumbnail && (
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[9.5px] font-mono text-white">
                      {formatDuration(video.duration)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white line-clamp-1">
                        {video.title}
                      </div>
                      <p className="mt-1 text-xs text-[#8d8881] line-clamp-2">{video.description}</p>
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-[#7d7872]">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {formatViews(video.views)}
                      </span>
                      <span>·</span>
                      <span>{video.owner?.fullname || video.owner?.username || 'Unknown'}</span>
                      <span className="ml-auto">{formatRelativeTime(video.createdAt)}</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        ) : (
          isAuthenticated &&
          !error && (
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-12 text-center">
              <Clock className="mx-auto h-8 w-8 text-[#d9a066] opacity-75" />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">
                No watch history yet
              </h3>
              <p className="mt-1 text-xs text-[#8d8881] max-w-sm mx-auto">
                Your backend returned an empty array from{' '}
                <code>GET /api/v1/users/history</code>. Once videos are added to your user&rsquo;s
                history, they will appear right here.
              </p>
            </div>
          )
        )}
      </div>
    </WorkspaceShell>
  )
}
