import { useMemo } from 'react'

// Generates clean initials avatar fallback with warm amber/obsidian gradients
const PALETTES = [
  ['#3d2817', '#f2c98a'],
  ['#1d2c3d', '#93c5fd'],
  ['#2d1c2e', '#f0abfc'],
  ['#162c25', '#6ee7b7'],
  ['#3a1f24', '#fca5a5'],
  ['#2a241b', '#e8cfa0'],
]

export function Avatar({
  src,
  name = 'User',
  size = 40,
  glow = false,
  className = '',
  ringClass = '',
}) {
  const palette = useMemo(() => {
    let hash = 0
    for (let i = 0; i < name.length; i += 1) {
      hash = (hash * 31 + name.charCodeAt(i)) % PALETTES.length
    }
    return PALETTES[Math.abs(hash) % PALETTES.length]
  }, [name])

  const initials = useMemo(() => {
    const parts = (name || 'U').trim().split(/\s+/)
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    return (parts[0] || 'U').slice(0, 2).toUpperCase()
  }, [name])

  return (
    <span
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${palette[0]} 0%, #0e0e10 100%)`,
        color: palette[1],
        fontSize: Math.max(10, Math.round(size * 0.34)),
      }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-display font-semibold select-none ${
        glow ? 'mesh-avatar-glow' : 'border border-white/15'
      } ${ringClass} ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        initials
      )}
    </span>
  )
}

export function formatRelativeTime(input) {
  if (!input) return 'just now'
  const date = new Date(input)
  if (Number.isNaN(date.getTime())) return 'recently'
  const diff = Math.floor((Date.now() - date.getTime()) / 1000)
  if (diff < 60) return `${Math.max(1, diff)}s`
  if (diff < 3600) return `${Math.floor(diff / 60)}m`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatDuration(seconds) {
  const num = Number(seconds) || 0
  const mins = Math.floor(num / 60)
  const secs = Math.floor(num % 60)
  const hrs = Math.floor(mins / 60)
  if (hrs > 0) {
    return `${hrs}:${String(mins % 60).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function formatViews(count) {
  const n = Number(count) || 0
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}
