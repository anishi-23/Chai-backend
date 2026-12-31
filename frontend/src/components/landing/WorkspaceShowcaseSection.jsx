import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Home,
  Mail,
  MessageSquare,
  Plus,
  Radio,
  Search,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Users,
} from 'lucide-react'
import { Avatar } from '../Avatar'
import { MeshLogo } from '../MeshLogo'
import { Reveal } from '../PageTransition'

// Animated odometer counter matching Image 4
function LiveCounter({ target = 189848460 }) {
  const [value, setValue] = useState(target - 142)

  useEffect(() => {
    const id = window.setInterval(() => {
      setValue((prev) => prev + Math.floor(Math.random() * 3) + 1)
    }, 2400)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="font-mono font-semibold text-white tracking-wider">
      {value.toLocaleString('en-US')}
    </span>
  )
}

const PREVIEW_ROWS = [
  { name: 'Clarisse Moreau', text: 'invited you to the shared group LVMH', time: '1m' },
  { name: 'Tamika Lovalina', text: 'updated her channel cover image', time: '6h' },
  { name: 'Eric Nomar', text: 'joined ProfileHub via /api/v1/users/register', time: '9h' },
  { name: 'Liana Forbes', text: 'shared the profile Brian Blake with you', time: '12h' },
  { name: 'Marcel T. Gaines', text: 'refreshed his session access token', time: '20h' },
]

export function WorkspaceShowcaseSection() {
  const [selectedName, setSelectedName] = useState('Clarisse Moreau')

  return (
    <section
      id="workspace-showcase"
      className="relative w-full overflow-hidden mesh-workspace-backdrop pt-28 sm:pt-36 pb-20 sm:pb-28 mesh-grain"
    >
      {/* Orbital golden arcs behind the hero text (Image 4) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-[18%] top-[24%] h-[520px] w-[780px] rounded-full border border-[#e8cfa0]/25"
          style={{ boxShadow: '0 0 80px rgba(217,160,102,0.16)' }}
        />
        <div
          className="absolute -right-[14%] top-[18%] h-[540px] w-[760px] rounded-full border border-[#f5e1bd]/28"
          style={{ boxShadow: '0 0 90px rgba(217,160,102,0.22)' }}
        />
        <div className="absolute left-[18%] top-[36%] h-6 w-6 rounded-full bg-white/70 blur-md" />
      </div>

      {/* Centered Hero Copy + Double-Bezel White CTA (Image 4) */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#9b968e]">
            Relationships Managed: <LiveCounter />
          </div>

          <h2 className="mt-5 font-display text-4xl sm:text-5xl md:text-[62px] font-bold tracking-[-0.035em] leading-[1.06] text-white">
            Every relationship, remembered.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15.5px] sm:text-base leading-relaxed text-[#9b968e]">
            ProfileHub brings together everyone you&rsquo;ve ever met. Automatically organized,
            intelligently searchable, always up to date. For you and your channel.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link to="/register" className="mesh-hero-cta">
              <span className="mesh-hero-cta-inner">Get ProfileHub Free</span>
            </Link>
          </div>
        </Reveal>
      </div>

      {/* Full 3-Column Dark App Shell Showcase matching Image 5 */}
      <Reveal delay={0.14} className="relative z-10 mx-auto mt-16 max-w-[1260px] px-4 sm:px-8">
        <div
          className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0d0d0f]/95 shadow-[0_32px_100px_rgba(0,0,0,0.85),0_0_90px_rgba(217,154,84,0.2)] backdrop-blur-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0a0a0c] p-4 flex flex-col justify-between">
              <div>
                <div className="px-2 pb-4 pt-1">
                  <MeshLogo size="sm" to="/dashboard" />
                </div>
                <div className="mb-4 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-[#7d7872]">
                  <Search className="h-3.5 w-3.5" />
                  <span>Search channels...</span>
                </div>

                <div className="space-y-1 text-[13px]">
                  {[
                    { icon: Home, label: 'Home', to: '/dashboard', active: true },
                    { icon: Users, label: 'Channels', to: '/channel' },
                    { icon: FileText, label: 'History', to: '/history' },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.label}
                        to={item.to}
                        className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 transition ${
                          item.active
                            ? 'bg-white/[0.09] text-white font-medium'
                            : 'text-[#9b968e] hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </div>

                <div className="mt-6 px-2.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d6963]">
                  <span>Groups</span>
                  <Plus className="h-3 w-3" />
                </div>
                <div className="mt-2 space-y-1 text-[12.5px]">
                  {[
                    { label: 'Starred', dot: '#e5e7eb' },
                    { label: 'Account Details', dot: '#60a5fa', to: '/settings/account' },
                    { label: 'Watch History', dot: '#34d399', to: '/history' },
                    { label: 'Security & JWT', dot: '#f87171', to: '/settings/security' },
                    { label: 'Avatar & Cover', dot: '#d9a066', to: '/settings/media' },
                    { label: 'API Explorer', dot: '#a78bfa', to: '/routes' },
                  ].map((g) => (
                    <Link
                      key={g.label}
                      to={g.to || '/dashboard'}
                      className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[#a19d96] transition hover:bg-white/[0.04] hover:text-white"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: g.dot }}
                      />
                      <span className="truncate">{g.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-white/[0.08] flex items-center justify-between px-1">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 text-xs text-[#a19d96] hover:text-white transition"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Create new</span>
                </Link>
                <Sparkles className="h-3.5 w-3.5 text-[#d9a066]" />
              </div>
            </aside>

            {/* Center Feed */}
            <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#101012]/90 flex flex-col">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07]">
                <span className="font-display text-sm font-semibold text-white">Home</span>
                <div className="flex items-center gap-2 text-[#8d8881]">
                  <ChevronDown className="h-4 w-4" />
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </div>
              </div>

              <div className="p-4 sm:p-5 space-y-5 flex-1">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] mb-3">
                    <span className="text-[#6d6963]">Now</span>
                    <span className="text-[#60a5fa]">Upcoming ↑</span>
                  </div>
                  <div className="space-y-1">
                    {PREVIEW_ROWS.map((row) => {
                      const active = selectedName === row.name
                      return (
                        <button
                          key={row.name}
                          type="button"
                          onClick={() => setSelectedName(row.name)}
                          className={`w-full flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-all duration-200 ${
                            active ? 'bg-white/[0.065]' : 'hover:bg-white/[0.03]'
                          }`}
                        >
                          <Avatar name={row.name} size={32} />
                          <div className="min-w-0 flex-1 text-[13px] text-[#b4afa7] truncate">
                            <span className="font-semibold text-white">{row.name}</span> {row.text}
                          </div>
                          <span className="text-[11px] text-[#6d6963] shrink-0">{row.time}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Featured news/video card matching Image 5 */}
                <div className="rounded-xl border border-white/[0.09] bg-white/[0.03] p-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-[10px] uppercase tracking-[0.12em] text-[#8d8881]">
                      Nadia Foster · In the news
                    </div>
                    <div className="mt-1 text-[13px] font-medium text-[#f2eee7] leading-snug">
                      All 11 ChaiAurBackend routes connected seamlessly with zero backend edits
                    </div>
                    <Link
                      to="/routes"
                      className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#60a5fa] hover:text-[#93c5fd]"
                    >
                      <span>Explore routes</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                  <div className="h-14 w-14 shrink-0 rounded-lg border border-white/10 bg-gradient-to-br from-[#d9a066]/35 via-[#2a221c] to-[#0f0e0d] flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-[#f2c98a]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inspector Panel matching Image 5 warm edge glow */}
            <aside
              className="lg:col-span-3 p-5 flex flex-col justify-between"
              style={{
                background:
                  'radial-gradient(95% 65% at 100% 96%, rgba(217,154,84,0.22) 0%, rgba(16,15,14,0.92) 70%)',
              }}
            >
              <div>
                <div className="flex justify-end">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#b4afa7]">
                    <Smile className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-3.5">
                  <Avatar name={selectedName} size={58} glow />
                  <div className="min-w-0">
                    <div className="font-display text-base font-semibold text-white truncate">
                      {selectedName}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.1em] text-[#8d8881]">
                      Creator · Active
                    </div>
                    <span className="mt-1.5 inline-flex items-center rounded bg-[#3b1c26] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#f8a4b8]">
                      Verified
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a]">
                    Network Strength
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#93c5fd]">
                    <Radio className="h-3 w-3" />
                    <span>High</span>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a] mb-3">
                    Timeline
                  </div>
                  <div className="space-y-3 text-[11.5px]">
                    {[
                      { icon: MessageSquare, color: '#d9a066', label: 'POST /login authenticated', date: 'LIVE NOW' },
                      { icon: Mail, color: '#a78bfa', label: 'GET /current-user synced', date: '2 MIN AGO' },
                      { icon: FileText, color: '#34d399', label: 'GET /history indexed', date: 'TODAY' },
                    ].map((t) => {
                      const Icon = t.icon
                      return (
                        <div key={t.label} className="flex items-start gap-2.5">
                          <span
                            className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded"
                            style={{ backgroundColor: `${t.color}22`, color: t.color }}
                          >
                            <Icon className="h-2.5 w-2.5" />
                          </span>
                          <div>
                            <div className="text-[#e8e4dc]">{t.label}</div>
                            <div className="text-[9.5px] text-[#7d7872]">{t.date}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08]">
                  <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#75706a] mb-2">
                    Properties
                  </div>
                  <div className="space-y-1.5 text-[10.5px]">
                    <div className="flex justify-between">
                      <span className="text-[#7d7872]">ROUTES</span>
                      <span className="text-[#f2eee7]">11 WIRED</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#7d7872]">BACKEND</span>
                      <span className="text-[#34d399]">UNTOUCHED</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
