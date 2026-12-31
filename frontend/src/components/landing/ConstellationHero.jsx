import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight, Radio } from 'lucide-react'
import { Avatar } from '../Avatar'

// Node coordinates in percentage of the 1200x520 SVG stage matching Image 1's constellation arc
const NODES = [
  { id: 'n1', x: 160, y: 395, name: 'Arjun Verma', route: '/register', tone: 'amber', size: 52, showLabel: false },
  { id: 'n2', x: 245, y: 270, name: 'Maya Chen', route: '/history', tone: 'amber', size: 46, showLabel: false },
  { id: 'n3', x: 280, y: 335, name: 'Riya Kapoor', route: '/channel', tone: 'amber', size: 44, showLabel: false },
  {
    id: 'n4',
    x: 332,
    y: 222,
    name: 'Nicolina Lindholm',
    route: '/channel',
    tone: 'blue',
    size: 62,
    showLabel: true,
    labelPos: 'top-right',
    tag: 'Channel Hub',
  },
  { id: 'n5', x: 472, y: 440, name: 'Clara Whitfield', route: '/dashboard', tone: 'blue', size: 60, showLabel: false },
  {
    id: 'n6',
    x: 515,
    y: 342,
    name: 'Alicia Puma',
    route: '/settings/account',
    tone: 'amber',
    size: 50,
    showLabel: true,
    labelPos: 'right',
    tag: 'Account API',
  },
  {
    id: 'n7',
    x: 750,
    y: 280,
    name: 'Marcos Sá',
    route: '/routes',
    tone: 'blue',
    size: 60,
    showLabel: true,
    labelPos: 'left',
    tag: '11 Routes',
  },
  { id: 'n8', x: 805, y: 122, name: 'Leo Park', route: '/settings/media', tone: 'amber', size: 54, showLabel: false },
  { id: 'n9', x: 892, y: 196, name: 'Nadia Foster', route: '/history', tone: 'amber', size: 48, showLabel: false },
  { id: 'n10', x: 760, y: 365, name: 'Eric Nomar', route: '/login', tone: 'amber', size: 42, showLabel: false },
  { id: 'n11', x: 805, y: 318, name: 'Kevin Kim', route: '/settings/security', tone: 'amber', size: 40, showLabel: false },
  {
    id: 'n12',
    x: 965,
    y: 410,
    name: 'Darren Adams',
    route: '/settings/security',
    tone: 'red',
    size: 48,
    showLabel: true,
    labelPos: 'bottom',
    tag: 'JWT Auth',
  },
]

const EDGES = [
  ['n1', 'n3'],
  ['n2', 'n4'],
  ['n3', 'n4'],
  ['n4', 'n5'],
  ['n5', 'n6'],
  ['n6', 'n7'],
  ['n7', 'n8'],
  ['n8', 'n9'],
  ['n7', 'n10'],
  ['n7', 'n11'],
  ['n7', 'n12'],
]

const BG_STARS = [
  [85, 160], [118, 132], [142, 185], [64, 210],
  [995, 290], [1042, 265], [1085, 310], [1110, 275], [1030, 355],
  [610, 120], [420, 110], [220, 150], [920, 95], [685, 430], [340, 445],
]

const toneColor = {
  blue: '#60a5fa',
  amber: '#e8a85e',
  red: '#f87171',
}

export function ConstellationHero() {
  const [hoveredId, setHoveredId] = useState(null)
  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]))

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] w-full overflow-hidden bg-[#0a0a0b] pt-28 pb-12 flex flex-col justify-between mesh-grain"
    >
      {/* Ambient radial lighting matching Image 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 42% at 50% 72%, rgba(217,154,84,0.14) 0%, rgba(16,14,12,0) 70%), radial-gradient(35% 32% at 72% 58%, rgba(140,180,255,0.08) 0%, transparent 72%)',
        }}
      />

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center mt-4 sm:mt-8">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-[62px] font-bold tracking-[-0.035em] leading-[1.06] text-white"
        >
          Your relationships are powerful.
          <br />
          Your team&rsquo;s are exponential.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#9a9690]"
        >
          When one creator joins ProfileHub, every profile, watch history timeline, and channel stays in
          sync. Powered by all 11 live backend routes with luminous dark-mode clarity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-6"
        >
          <Link
            to="/dashboard"
            className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#e0a86d] transition-colors hover:text-[#f7cf9a]"
          >
            <span>Open ProfileHub Workspace</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Interactive Constellation Stage */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-[1260px] px-2 sm:px-6">
        <div className="relative w-full aspect-[1200/490] min-h-[300px]">
          <svg
            viewBox="0 0 1200 490"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="beam-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,232,190,0.85)" />
                <stop offset="50%" stopColor="rgba(217,154,84,0.95)" />
                <stop offset="100%" stopColor="rgba(165,200,255,0.8)" />
              </linearGradient>
              <filter id="glow-line" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle background constellation dust */}
            <g opacity="0.28">
              <polyline
                points="64,210 85,160 118,132 142,185"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.6"
              />
              <polyline
                points="995,290 1042,265 1085,310 1110,275"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.6"
              />
              <polyline
                points="1042,265 1030,355"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.6"
              />
              {BG_STARS.map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 2 : 1.2} fill="#f5ede0" />
              ))}
            </g>

            {/* Luminous connecting light beams */}
            {EDGES.map(([aId, bId], idx) => {
              const a = nodeMap[aId]
              const b = nodeMap[bId]
              const active = hoveredId === aId || hoveredId === bId
              return (
                <g key={`${aId}-${bId}`}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="url(#beam-gold)"
                    strokeWidth={active ? 4.2 : 2.6}
                    strokeOpacity={active ? 0.95 : 0.42}
                    filter="url(#glow-line)"
                    className="transition-all duration-300"
                  />
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#fff8eb"
                    strokeWidth={active ? 1.8 : 1.1}
                    strokeOpacity={active ? 1 : 0.72}
                    strokeDasharray="10 150"
                    style={{
                      animation: `shimmerLine ${4.6 + (idx % 4) * 1.1}s linear infinite`,
                      animationDelay: `${idx * -0.6}s`,
                    }}
                  />
                </g>
              )
            })}

            {/* Halo circles around focal nodes */}
            {NODES.filter((n) => n.showLabel).map((n) => (
              <circle
                key={`halo-${n.id}`}
                cx={n.x}
                cy={n.y}
                r={n.size * 0.96}
                fill="none"
                stroke={n.tone === 'blue' ? 'rgba(130,180,255,0.22)' : 'rgba(242,190,120,0.2)'}
                strokeWidth="1"
              />
            ))}
          </svg>

          {/* Interactive Avatar Nodes positioned over SVG coordinates */}
          {NODES.map((node, index) => {
            const isHovered = hoveredId === node.id
            const glowStyle =
              node.tone === 'blue'
                ? '0 0 0 2.5px rgba(255,255,255,0.92), 0 0 22px rgba(130,185,255,0.75), 0 0 46px rgba(242,195,120,0.45)'
                : '0 0 0 2.5px rgba(255,244,224,0.95), 0 0 22px rgba(232,162,84,0.8), 0 0 48px rgba(217,140,66,0.4)'

            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + index * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  left: `${(node.x / 1200) * 100}%`,
                  top: `${(node.y / 490) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute z-20"
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <Link
                  to={node.route}
                  className="group relative block focus:outline-none"
                  title={`${node.name} — ${node.tag || 'Open route'}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.14 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    style={{
                      width: `clamp(30px, ${(node.size / 1260) * 100}vw, ${node.size}px)`,
                      height: `clamp(30px, ${(node.size / 1260) * 100}vw, ${node.size}px)`,
                      boxShadow: glowStyle,
                    }}
                    className="rounded-full overflow-hidden flex items-center justify-center bg-[#1c1a17]"
                  >
                    <Avatar
                      name={node.name}
                      size={node.size}
                      className="h-full w-full !border-0"
                    />
                  </motion.div>

                  {/* Floating dark glass pill tooltip (always visible for primary nodes, revealed on hover for others) */}
                  {(node.showLabel || isHovered) && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className={`hidden sm:flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#191817]/88 px-2.5 py-1.5 text-[11px] font-medium text-[#f2eee7] shadow-[0_12px_28px_rgba(0,0,0,0.65)] backdrop-blur-md pointer-events-none absolute ${
                        node.labelPos === 'top-right'
                          ? 'bottom-full left-1/2 mb-4 -translate-x-1/4'
                          : node.labelPos === 'left'
                            ? 'right-full top-1/2 mr-4 -translate-y-1/2'
                            : node.labelPos === 'right'
                              ? 'left-full top-1/2 ml-3 -translate-y-1/2'
                              : node.labelPos === 'bottom'
                                ? 'top-full right-0 mt-3'
                                : 'bottom-full left-1/2 mb-2.5 -translate-x-1/2'
                      }`}
                    >
                      <Radio
                        className="h-3 w-3 shrink-0"
                        style={{ color: toneColor[node.tone] || '#60a5fa' }}
                      />
                      <span>{node.name}</span>
                      {isHovered && node.tag && (
                        <span className="ml-0.5 rounded bg-white/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#f2c98a]">
                          {node.tag}
                        </span>
                      )}
                    </motion.div>
                  )}
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
