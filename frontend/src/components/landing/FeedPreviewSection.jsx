import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  Image as ImageIcon,
  KeyRound,
  Newspaper,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Tv,
  UserPlus,
  Users,
  Home,
  Plus,
  Search,
  LayoutGrid,
} from 'lucide-react'
import { Avatar } from '../Avatar'
import { Reveal } from '../PageTransition'

const FILTERS = [
  { id: 'all', label: 'All Activity', icon: LayoutGrid },
  { id: 'auth', label: 'Auth & Sessions', icon: KeyRound },
  { id: 'channel', label: 'Channels', icon: Tv },
  { id: 'history', label: 'Watch History', icon: Newspaper },
  { id: 'media', label: 'Avatar & Cover', icon: ImageIcon },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'profile', label: 'Profile Updates', icon: Users },
  { id: 'register', label: 'Onboarding', icon: UserPlus },
  { id: 'upcoming', label: 'Upcoming', icon: Clock },
]

const FEED_ITEMS = [
  {
    id: 'f1',
    cat: 'history',
    name: 'Emma Liu',
    time: '30m',
    meta: 'POST · WATCH HISTORY',
    body: 'Watched “Building Production JWT Auth with Express 5 & MongoDB”.',
    badgeColor: 'bg-emerald-500/15 text-emerald-700',
  },
  {
    id: 'f2',
    cat: 'channel',
    name: 'Maya Chen',
    time: '2h',
    meta: 'GET · /C/MAYACHEN',
    body: 'Channel profile synced — 14.2K subscribers & 128 subscribed channels.',
    badgeColor: 'bg-sky-500/15 text-sky-700',
  },
  {
    id: 'f3',
    cat: 'security',
    name: 'David Moreno',
    time: '3h',
    meta: 'POST · /CHANGE-PASSWORD',
    highlight: 'Password rotated & bcrypt hash updated seamlessly',
    badgeColor: 'bg-rose-500/15 text-rose-700',
  },
  {
    id: 'f4',
    cat: 'media',
    name: 'Clara Whitfield',
    time: '4h',
    meta: 'PATCH · /AVATAR',
    body: 'Uploaded a new Cloudinary avatar and cover banner.',
    badgeColor: 'bg-amber-500/15 text-amber-700',
  },
  {
    id: 'f5',
    cat: 'profile',
    group: true,
    names: ['Nora', 'James', 'Kai'],
    time: '5h',
    body: 'Keep your account details current via PATCH /update-account.',
  },
  {
    id: 'f6',
    cat: 'auth',
    name: 'Kevin Kim',
    time: '6h',
    meta: 'POST · /REFRESH-TOKEN',
    tag: 'Bearer accessToken rotated',
    badgeColor: 'bg-indigo-500/15 text-indigo-700',
  },
  {
    id: 'f7',
    cat: 'register',
    name: 'Anishi Srivastava',
    time: '1d',
    meta: 'POST · /REGISTER',
    body: 'Registered new creator profile with multipart avatar & cover uploads.',
  },
  {
    id: 'f8',
    cat: 'upcoming',
    name: 'ProfileHub Workspace',
    time: 'next',
    meta: 'GET · /CURRENT-USER',
    body: 'Live session heartbeat automatically re-hydrates your inspector panel.',
  },
]

export function FeedPreviewSection() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleItems =
    activeFilter === 'all'
      ? FEED_ITEMS.slice(0, 6)
      : FEED_ITEMS.filter((item) => item.cat === activeFilter)

  return (
    <section
      id="feed-preview"
      className="relative w-full overflow-hidden mesh-feed-light py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10 grid lg:grid-cols-12 items-center gap-12 lg:gap-16">
        {/* Left filter list matching Image 3 */}
        <Reveal className="lg:col-span-5">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08] text-[#171513]">
            Never miss what matters.
          </h2>
          <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-[#6b655e]">
            Track every authentication event, channel update, watch history item, and media change
            in one calm, filterable timeline — built straight on top of your existing backend.
          </p>

          <div className="mt-10">
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7c756c] mb-4">
              Filter Feed
            </div>
            <div className="flex flex-col gap-1">
              {FILTERS.map((filter) => {
                const Icon = filter.icon
                const active = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`group flex w-fit items-center gap-3 rounded-xl px-3 py-2 text-[14.5px] transition-all duration-300 ${
                      active
                        ? 'bg-[#171513] text-white shadow-[0_8px_22px_rgba(23,21,19,0.16)]'
                        : 'text-[#5b554e] hover:bg-black/[0.045] hover:text-[#171513]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 transition-colors ${
                        active ? 'text-[#f2c98a]' : 'text-[#7c756c] group-hover:text-[#171513]'
                      }`}
                    />
                    <span className="font-medium">{filter.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Right mobile feed card matching Image 3 */}
        <Reveal delay={0.12} className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[390px] rounded-[36px] border border-white/85 bg-[#fafaf8]/92 p-5 shadow-[0_32px_90px_rgba(128,96,64,0.18),inset_0_1px_0_#ffffff] backdrop-blur-xl">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06]">
              <span className="font-display text-lg font-bold text-[#171513]">Home</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#524d47] transition hover:bg-black/[0.04]"
                  title="Reset filter"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </button>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/[0.08] bg-white text-[#524d47]">
                  <Smile className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 pb-2 text-[10px] font-semibold uppercase tracking-[0.12em]">
              <span className="text-[#8d867e]">Today</span>
              <span className="text-[#3b82f6]">Live ↑</span>
            </div>

            <div className="min-h-[370px] space-y-3">
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border border-black/[0.05] bg-white/80 p-3 shadow-[0_2px_10px_rgba(0,0,0,0.03)]"
                  >
                    {item.group ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {item.names.map((n) => (
                              <Avatar key={n} name={n} size={30} ringClass="ring-2 ring-white !border-0" />
                            ))}
                          </div>
                          <span className="text-[11px] text-[#9b948c]">{item.time}</span>
                        </div>
                        <p className="text-[12.5px] leading-snug text-[#46413b]">{item.body}</p>
                      </div>
                    ) : (
                      <div className="flex items-start gap-3">
                        <Avatar name={item.name} size={34} className="shrink-0 !border-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-semibold text-[#171513] truncate">
                              {item.name}
                            </span>
                            <span className="text-[11px] text-[#a39c93] shrink-0">{item.time}</span>
                          </div>
                          {item.meta && (
                            <div className="mt-0.5 text-[10px] font-medium tracking-[0.06em] text-[#8d867e]">
                              {item.meta}
                            </div>
                          )}
                          {item.body && (
                            <p className="mt-1.5 text-[12.5px] leading-snug text-[#534d46]">
                              {item.body}
                            </p>
                          )}
                          {item.highlight && (
                            <div className="mt-2 rounded-xl bg-[#f1efe9] px-3 py-2 text-[12px] text-[#35312c]">
                              {item.highlight}
                            </div>
                          )}
                          {item.tag && (
                            <div className="mt-2 inline-flex items-center rounded-md bg-sky-100 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                              {item.tag}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Bottom floating tab bar mimicking Image 3 */}
            <div className="mt-4 flex items-center justify-around rounded-full border border-black/[0.06] bg-white/95 py-2.5 px-4 shadow-[0_10px_26px_rgba(0,0,0,0.08)] text-[#6c665f]">
              <Home className="h-4 w-4 text-[#171513]" />
              <Radio className="h-4 w-4" />
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#171513] text-white">
                <Plus className="h-3.5 w-3.5" />
              </span>
              <Search className="h-4 w-4" />
              <Calendar className="h-4 w-4" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
