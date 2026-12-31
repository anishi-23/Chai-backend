import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Code2,
  FileText,
  Home,
  Image as ImageIcon,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  Radio,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  UserCog,
  Users,
  X,
} from 'lucide-react'
import { MeshLogo } from './MeshLogo'
import { Avatar, formatRelativeTime } from './Avatar'
import { useAuth } from '../context/AuthContext'

const MAIN_NAV = [
  { label: 'Home', to: '/dashboard', icon: Home },
  { label: 'Channel', to: '/channel', icon: Users },
  { label: 'History', to: '/history', icon: FileText },
  { label: 'Routes', to: '/routes', icon: Code2 },
]

const GROUP_LINKS = [
  { label: 'Account Details', to: '/settings/account', dot: '#60a5fa', icon: UserCog },
  { label: 'Avatar & Cover', to: '/settings/media', dot: '#d9a066', icon: ImageIcon },
  { label: 'Security & JWT', to: '/settings/security', dot: '#f87171', icon: ShieldCheck },
  { label: 'Landing Showcase', to: '/', dot: '#34d399', icon: Sparkles },
]

export function WorkspaceShell({
  title = 'Home',
  headerActions = null,
  inspector = null,
  children,
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, activity, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    const clean = searchTerm.trim().replace(/^@/, '')
    if (!clean) return
    navigate(`/c/${encodeURIComponent(clean)}`)
    setSearchTerm('')
    setMobileOpen(false)
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 pb-4 pt-1">
          <MeshLogo size="sm" to="/" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-[#8d8881] hover:text-white"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search jumps directly to /c/:username */}
        <form onSubmit={handleSearch} className="mb-4 relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#6e6a64]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search @username..."
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] pl-9 pr-3 py-2 text-xs text-white placeholder-[#6e6a64] outline-none transition focus:border-[#d9a066]/50 focus:bg-white/[0.05]"
          />
        </form>

        <nav className="space-y-1 text-[13px]" aria-label="Workspace">
          {MAIN_NAV.map((item) => {
            const Icon = item.icon
            const active =
              item.to === '/channel'
                ? location.pathname === '/channel' || location.pathname.startsWith('/c/')
                : location.pathname.startsWith(item.to)
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors ${
                  active
                    ? 'text-white font-medium'
                    : 'text-[#9b968e] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workspace-nav-active"
                    className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/[0.06] -z-10"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-7 px-2.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d6963]">
          <span>Groups</span>
          <Link to="/settings/account" title="Settings" className="hover:text-white transition">
            <Plus className="h-3 w-3" />
          </Link>
        </div>

        <div className="mt-2 space-y-1 text-[12.5px]">
          {GROUP_LINKS.map((g) => {
            const active = location.pathname === g.to
            return (
              <Link
                key={g.label}
                to={g.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition ${
                  active
                    ? 'bg-white/[0.07] text-white'
                    : 'text-[#a19d96] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: g.dot }}
                />
                <span className="truncate">{g.label}</span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Bottom controls matching Image 5 */}
      <div className="pt-3 border-t border-white/[0.08] space-y-2">
        {isAuthenticated ? (
          <div className="flex items-center justify-between gap-2 px-1">
            <Link
              to="/settings/account"
              className="flex min-w-0 items-center gap-2.5 rounded-lg p-1 hover:bg-white/[0.05] transition flex-1"
            >
              <Avatar src={user?.avatar} name={user?.fullname || user?.username || 'U'} size={28} />
              <div className="min-w-0">
                <div className="truncate text-xs font-medium text-white">
                  {user?.fullname || user?.username}
                </div>
                <div className="truncate text-[10px] text-[#7d7872]">@{user?.username}</div>
              </div>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8d8881] hover:bg-rose-500/15 hover:text-rose-300 transition"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/register"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-2 text-xs text-[#e8e5df] hover:bg-white/[0.09] transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Create new</span>
            </Link>
            <Link
              to="/login"
              className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#0a0a0b] hover:bg-[#f2ede4] transition"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  )

  const defaultInspector = (
    <div className="p-5 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-end">
          <Link
            to="/settings/account"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#b4afa7] hover:text-white transition"
            title="Account settings"
          >
            <Smile className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-2 flex items-center gap-3.5">
          <Avatar
            src={user?.avatar}
            name={user?.fullname || user?.username || 'ProfileHub Guest'}
            size={60}
            glow
          />
          <div className="min-w-0">
            <div className="font-display text-base font-semibold text-white truncate">
              {user?.fullname || 'Guest Explorer'}
            </div>
            <div className="text-[10px] uppercase tracking-[0.1em] text-[#8d8881] truncate">
              {user?.username ? `@${user.username}` : 'Not signed in'}
            </div>
            <span
              className={`mt-1.5 inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                isAuthenticated
                  ? 'bg-[#3b1c26] text-[#f8a4b8]'
                  : 'bg-white/[0.08] text-[#b4afa7]'
              }`}
            >
              {isAuthenticated ? 'Active JWT' : 'Preview Mode'}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a]">
            Network Strength
          </div>
          <div
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider border ${
              isAuthenticated
                ? 'border-[#60a5fa]/35 bg-[#60a5fa]/12 text-[#93c5fd]'
                : 'border-[#d9a066]/35 bg-[#d9a066]/10 text-[#f2c98a]'
            }`}
          >
            <Radio className="h-3 w-3" />
            <span>{isAuthenticated ? 'High' : 'Guest'}</span>
          </div>
        </div>

        <div className="mt-6">
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a] mb-3">
            Timeline
          </div>
          <div className="space-y-3 text-[11.5px]">
            {(activity.length > 0
              ? activity.slice(0, 4)
              : [
                  {
                    id: 'd1',
                    color: '#d9a066',
                    title: 'ProfileHub workspace ready',
                    meta: 'GET /api/v1/users',
                    timestamp: new Date().toISOString(),
                  },
                  {
                    id: 'd2',
                    color: '#60a5fa',
                    title: '11 backend routes mapped',
                    meta: 'VITE PROXY :8000',
                    timestamp: new Date().toISOString(),
                  },
                ]
            ).map((evt) => (
              <div key={evt.id} className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded"
                  style={{ backgroundColor: `${evt.color || '#d9a066'}24`, color: evt.color || '#d9a066' }}
                >
                  <MessageSquare className="h-2.5 w-2.5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[#e8e4dc] leading-snug truncate">{evt.title}</div>
                  <div className="text-[9.5px] text-[#7d7872] uppercase tracking-wider">
                    {evt.meta || formatRelativeTime(evt.timestamp)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/[0.08]">
          <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a] mb-2.5">
            Properties
          </div>
          <div className="space-y-2 text-[10.5px]">
            <div className="flex justify-between gap-2">
              <span className="text-[#7d7872]">EMAIL</span>
              <span className="text-[#f2eee7] truncate">{user?.email || '—'}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#7d7872]">CREATED</span>
              <span className="text-[#f2eee7]">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })
                  : '—'}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#7d7872]">BACKEND</span>
              <span className="text-[#34d399]">PORT 8000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.08] text-[10.5px] text-[#7d7872] leading-relaxed">
        <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a] mb-1">
          Sources
        </div>
        Connected via <code className="text-[#e8b87d]">/api/v1/users</code> using Bearer JWT &amp;
        credentials cookies.
      </div>
    </div>
  )

  return (
    <div className="min-h-screen w-full mesh-workspace-backdrop p-0 sm:p-4 lg:p-6 mesh-grain">
      <div className="relative z-10 mx-auto max-w-[1440px] min-h-screen sm:min-h-[calc(100vh-3rem)] overflow-hidden sm:rounded-2xl border-0 sm:border border-white/[0.11] bg-[#0d0d0f]/92 shadow-[0_32px_100px_rgba(0,0,0,0.8),0_0_80px_rgba(217,154,84,0.14)] backdrop-blur-2xl grid grid-cols-1 lg:grid-cols-[235px_1fr_305px]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block border-r border-white/[0.08] bg-[#0a0a0c]">
          {sidebarContent}
        </aside>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-y-0 left-0 z-50 w-[260px] border-r border-white/[0.1] bg-[#0a0a0c] lg:hidden"
              >
                {sidebarContent}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Center Main Column */}
        <main className="flex flex-col min-w-0 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#101012]/90">
          <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#101012]/90 px-4 sm:px-6 py-3.5 backdrop-blur-xl">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#d4d0c8]"
                aria-label="Open navigation"
              >
                <Menu className="h-4 w-4" />
              </button>
              <h1 className="font-display text-[15px] font-semibold text-white truncate">{title}</h1>
            </div>
            <div className="flex items-center gap-2">{headerActions}</div>
          </header>

          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 p-4 sm:p-6 overflow-y-auto"
          >
            {children}
          </motion.div>
        </main>

        {/* Right Inspector Column with warm amber corner glow (Image 5) */}
        <aside
          className="min-w-0"
          style={{
            background:
              'radial-gradient(95% 60% at 100% 98%, rgba(217,154,84,0.22) 0%, rgba(16,15,14,0.92) 72%)',
          }}
        >
          {inspector || defaultInspector}
        </aside>
      </div>
    </div>
  )
}
