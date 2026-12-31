import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export function ToastBanner() {
  const { toast, setToast } = useAuth()

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-[#161514]/92 px-4 py-2.5 text-sm text-[#f5f3ef] shadow-[0_18px_48px_rgba(0,0,0,0.65),0_0_24px_rgba(217,160,102,0.18)] backdrop-blur-xl"
          >
            {toast.tone === 'error' ? (
              <AlertCircle className="h-4 w-4 text-[#f87171] shrink-0" />
            ) : toast.tone === 'info' ? (
              <Info className="h-4 w-4 text-[#60a5fa] shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-[#d9a066] shrink-0" />
            )}
            <span className="max-w-xs truncate">{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-1 text-white/40 transition hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
