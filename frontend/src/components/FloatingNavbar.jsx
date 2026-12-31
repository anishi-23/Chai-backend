import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MeshLogo } from './MeshLogo'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
  { label: 'Overview', to: '/#hero', match: '/' },
  { label: 'Channel', to: '/channel', match: '/channel' },
  { label: 'History', to: '/history', match: '/history' },
  { label: 'Routes', to: '/routes', match: '/routes' },
]

export function FloatingNavbar({ variant = 'dark' }) {
  const location = useLocation()
  const { isAuthenticated, user } = useAuth()
  const isLight = variant === 'light'

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none"
    >
      <div className="mx-auto max-w-[1380px] flex items-center justify-between gap-4">
        <div className="pointer-events-auto">
          <MeshLogo variant={isLight ? 'light' : 'dark'} />
        </div>

        {/* Centered floating glass pill matching all 5 screenshots */}
        <nav
          aria-label="Primary"
          className={`pointer-events-auto hidden md:flex items-center gap-1 rounded-full px-2 py-1.5 transition-all duration-500 ${
            isLight ? 'mesh-nav-pill-light' : 'mesh-nav-pill-dark'
          }`}
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.match === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.match)
            const linkClass = `relative rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-300 ${
              isLight
                ? active
                  ? 'text-[#111110]'
                  : 'text-[#5b564f] hover:text-[#111110]'
                : active
                  ? 'text-white'
                  : 'text-[#a19d96] hover:text-white'
            }`

            if (item.to.startsWith('/#')) {
              return (
                <a key={item.label} href={item.to} className={linkClass}>
                  {active && (
                    <motion.span
                      layoutId={`nav-active-${variant}`}
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isLight ? 'bg-black/[0.06]' : 'bg-white/[0.1]'
                      }`}
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              )
            }

            return (
              <Link key={item.label} to={item.to} className={linkClass}>
                {active && (
                  <motion.span
                    layoutId={`nav-active-${variant}`}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isLight ? 'bg-black/[0.06]' : 'bg-white/[0.1]'
                    }`}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Right auth pills */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className={`hidden sm:inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                  isLight
                    ? 'bg-black/[0.06] text-[#111110] hover:bg-black/[0.12]'
                    : 'bg-white/[0.08] text-[#e8e5df] border border-white/10 hover:bg-white/[0.14]'
                }`}
              >
                <span className="h-5 w-5 rounded-full overflow-hidden border border-[#d9a066]/60 bg-[#1e1d1b] inline-flex items-center justify-center text-[9px] font-bold text-[#f2c98a]">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.username} className="h-full w-full object-cover" />
                  ) : (
                    (user?.username || 'U').slice(0, 1).toUpperCase()
                  )}
                </span>
                <span>@{user?.username}</span>
              </Link>
              <Link
                to="/dashboard"
                className={`rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                  isLight
                    ? 'bg-[#111110] text-white hover:bg-[#2a2825] shadow-md'
                    : 'bg-white text-[#0a0a0b] hover:bg-[#f2ede4] shadow-[0_0_24px_rgba(255,255,255,0.22)]'
                }`}
              >
                Workspace
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                  isLight
                    ? 'bg-black/[0.05] text-[#111110] hover:bg-black/[0.11]'
                    : 'bg-white/[0.07] text-[#e8e5df] border border-white/10 hover:bg-white/[0.13]'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className={`rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 ${
                  isLight
                    ? 'bg-[#111110] text-white hover:bg-[#2a2825] shadow-md'
                    : 'bg-white text-[#0a0a0b] hover:bg-[#f3eee5] shadow-[0_0_26px_rgba(255,244,224,0.25)]'
                }`}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  )
}
