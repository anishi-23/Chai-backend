import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Lock, Unlock } from 'lucide-react'
import { WorkspaceShell } from '../components/WorkspaceShell'
import { BACKEND_ROUTES } from '../lib/api'

const METHOD_STYLE = {
  GET: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  POST: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  PATCH: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
}

const CATEGORIES = ['All', 'Auth', 'Profile', 'Media', 'Security', 'Network']

export function RoutesExplorerPage() {
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(BACKEND_ROUTES[0])

  const filtered =
    category === 'All'
      ? BACKEND_ROUTES
      : BACKEND_ROUTES.filter((r) => r.category === category)

  const inspector = (
    <div className="p-5 space-y-5">
      <div>
        <span
          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-mono font-semibold ${METHOD_STYLE[selected.method]}`}
        >
          {selected.method}
        </span>
        <h3 className="mt-3 font-display text-lg font-bold text-white">{selected.label}</h3>
        <code className="mt-1 block text-xs text-[#f2c98a] break-all">{selected.path}</code>
        <p className="mt-3 text-xs text-[#9b968e] leading-relaxed">{selected.description}</p>
      </div>

      <div className="pt-4 border-t border-white/[0.08] space-y-2.5 text-[11px]">
        <div className="flex justify-between">
          <span className="text-[#7d7872]">AUTH</span>
          <span className={selected.auth ? 'text-[#f8a4b8]' : 'text-[#34d399]'}>
            {selected.auth ? 'verifyJWT Required' : 'Public'}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#7d7872]">FORMAT</span>
          <span className="text-white font-mono text-[10px]">{selected.contentType}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#7d7872]">GROUP</span>
          <span className="text-white">{selected.category}</span>
        </div>
      </div>

      <Link
        to={selected.uiRoute}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-xs font-semibold text-[#0a0a0b] hover:bg-[#f2ede4] transition"
      >
        <span>Open UI Screen</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  )

  return (
    <WorkspaceShell title="API Route Map (11 Routes)" inspector={inspector}>
      <div className="space-y-5">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition ${
                category === c
                  ? 'bg-white text-[#0a0a0b]'
                  : 'border border-white/[0.1] bg-white/[0.03] text-[#a19d96] hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.map((route) => {
            const active = selected.id === route.id
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setSelected(route)}
                className={`w-full text-left flex items-center gap-3.5 rounded-xl border px-4 py-3 transition-all duration-200 ${
                  active
                    ? 'border-[#d9a066]/45 bg-white/[0.06]'
                    : 'border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.045]'
                }`}
              >
                <span
                  className={`w-14 shrink-0 text-center rounded border px-1.5 py-0.5 text-[10px] font-mono font-semibold ${METHOD_STYLE[route.method]}`}
                >
                  {route.method}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-white truncate">{route.label}</div>
                  <div className="text-[11px] font-mono text-[#7d7872] truncate">{route.path}</div>
                </div>
                <span
                  title={route.auth ? 'verifyJWT required' : 'Public route'}
                  className="shrink-0 text-[#7d7872]"
                >
                  {route.auth ? (
                    <Lock className="h-3.5 w-3.5 text-[#f8a4b8]" />
                  ) : (
                    <Unlock className="h-3.5 w-3.5 text-[#34d399]" />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </WorkspaceShell>
  )
}
