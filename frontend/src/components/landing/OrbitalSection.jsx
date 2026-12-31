import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ChevronRight,
  KeyRound,
  UserPlus,
  History,
  Tv,
  Image as ImageIcon,
  ShieldCheck,
  RefreshCw,
  Code2,
} from 'lucide-react'
import { Reveal } from '../PageTransition'

const ORBIT_BADGES = [
  { icon: Tv, label: 'Channel', to: '/channel', style: { left: '20%', top: '26%' }, tone: 'text-[#d98456]' },
  { icon: UserPlus, label: 'Register', to: '/register', style: { left: '27%', top: '57%' }, tone: 'text-[#2b2a27]' },
  { icon: History, label: 'History', to: '/history', style: { left: '42%', top: '63%' }, tone: 'text-[#4c4640]' },
  { icon: KeyRound, label: 'Sign In', to: '/login', style: { left: '6%', top: '87%' }, tone: 'text-[#f8fafc] bg-black/55 border-white/30' },
]

const MINI_INTEGRATION_ICONS = [
  { icon: UserPlus, title: 'Register', to: '/register' },
  { icon: KeyRound, title: 'Login', to: '/login' },
  { icon: ShieldCheck, title: 'Change Password', to: '/settings/security' },
  { icon: RefreshCw, title: 'Refresh Token', to: '/settings/security' },
  { icon: ImageIcon, title: 'Avatar & Cover', to: '/settings/media' },
  { icon: Tv, title: 'Channel Profile', to: '/channel' },
  { icon: History, title: 'Watch History', to: '/history' },
  { icon: Code2, title: 'All 11 Routes', to: '/routes' },
]

export function OrbitalSection() {
  return (
    <section
      id="orbital"
      className="relative min-h-[92vh] w-full overflow-hidden mesh-radiant-light flex items-center py-24 sm:py-32"
    >
      {/* Concentric glowing orbital rings matching Image 2 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-[22%] top-1/2 -translate-y-1/2 h-[820px] w-[820px] rounded-full border border-white/75 shadow-[0_0_60px_rgba(255,244,214,0.65),inset_0_0_60px_rgba(255,244,214,0.35)]"
        />
        <div
          className="absolute -left-[12%] top-1/2 -translate-y-1/2 h-[610px] w-[610px] rounded-full border border-white/65 shadow-[0_0_50px_rgba(244,210,152,0.5)] animate-orbit-slow"
        >
          <span className="absolute -top-1 left-1/3 h-2 w-2 rounded-full bg-white shadow-[0_0_12px_white]" />
          <span className="absolute bottom-8 right-12 h-1.5 w-1.5 rounded-full bg-[#fff5d6] shadow-[0_0_10px_#fff5d6]" />
        </div>
        <div
          className="absolute -left-[2%] top-1/2 -translate-y-1/2 h-[410px] w-[410px] rounded-full border border-white/70 animate-orbit-reverse"
        >
          <span className="absolute top-12 right-10 h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_white]" />
        </div>
        <div
          className="absolute left-[7%] top-1/2 -translate-y-1/2 h-[220px] w-[220px] rounded-full border border-white/80 shadow-[0_0_90px_rgba(255,255,255,0.95)]"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,250,235,0.85) 32%, rgba(217,178,120,0.3) 65%, transparent 100%)',
          }}
        />
        {/* Sweeping light streak bottom right */}
        <div
          className="absolute bottom-0 right-[22%] h-[360px] w-[2px] rotate-[28deg] origin-bottom opacity-80"
          style={{
            background: 'linear-gradient(to top, rgba(255,255,255,0.95), rgba(255,220,235,0.45), transparent)',
            boxShadow: '0 0 24px rgba(255,255,255,0.85)',
          }}
        />
        <div className="absolute bottom-[4%] left-[55%] h-3 w-3 rounded-full bg-white shadow-[0_0_26px_10px_rgba(255,215,235,0.9)] animate-pulse-glow" />
      </div>

      {/* Floating interactive orbital route pills */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none">
        {ORBIT_BADGES.map((badge, i) => {
          const Icon = badge.icon
          return (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={badge.style}
              className="pointer-events-auto absolute animate-float-slow"
            >
              <Link
                to={badge.to}
                title={`Open ${badge.label}`}
                className={`group flex h-16 w-16 items-center justify-center rounded-full border border-white/65 bg-white/35 shadow-[0_14px_38px_rgba(88,58,32,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/60 ${badge.tone}`}
              >
                <Icon className="h-7 w-7" />
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Right Content Column matching Image 2 */}
      <div className="relative z-10 mx-auto w-full max-w-[1260px] px-6 sm:px-10 grid lg:grid-cols-2 items-center gap-12">
        <div className="hidden lg:block" />
        <Reveal className="max-w-lg">
          <h2 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.035em] leading-[1.06] text-[#171513]">
            Your network,
            <br />
            finally under control.
          </h2>

          <p className="mt-6 text-[16px] leading-relaxed text-[#5c544b]">
            Every login, every avatar upload, every channel lookup, and every watch history entry.
            ProfileHub connects directly to all 11 Express &amp; MongoDB endpoints without changing a
            single line of your backend.
          </p>

          <Link
            to="/routes"
            className="group mt-7 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1c1815] transition-colors hover:text-[#7c4d25]"
          >
            <span>View all 11 API routes</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Frosted mini route icon strip matching Image 2 */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {MINI_INTEGRATION_ICONS.map(({ icon: Icon, title, to }) => (
              <Link
                key={title}
                to={to}
                title={title}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/60 bg-white/45 text-[#8a6a58] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80 hover:text-[#171513]"
              >
                <Icon className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
