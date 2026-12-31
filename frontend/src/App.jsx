import { AnimatePresence } from 'framer-motion'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ToastBanner } from './components/ToastBanner'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { DashboardPage } from './pages/DashboardPage'
import { ChannelPage } from './pages/ChannelPage'
import { HistoryPage } from './pages/HistoryPage'
import { SettingsPage } from './pages/SettingsPage'
import { RoutesExplorerPage } from './pages/RoutesExplorerPage'
import { MeshLogo } from './components/MeshLogo'

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] mesh-workspace-backdrop flex flex-col items-center justify-center px-6 text-center">
      <MeshLogo size="lg" />
      <h1 className="mt-8 font-display text-5xl font-bold text-white tracking-[-0.03em]">404</h1>
      <p className="mt-3 text-sm text-[#9b968e]">This route doesn&rsquo;t exist in ProfileHub.</p>
      <Link to="/" className="mesh-hero-cta mt-8">
        <span className="mesh-hero-cta-inner">Return Home</span>
      </Link>
    </div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/home" element={<Navigate to="/dashboard" replace />} />
        <Route path="/channel" element={<ChannelPage />} />
        <Route path="/c/:username" element={<ChannelPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/settings" element={<Navigate to="/settings/account" replace />} />
        <Route path="/settings/:section" element={<SettingsPage />} />
        <Route path="/routes" element={<RoutesExplorerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AnimatedRoutes />
        <ToastBanner />
      </AuthProvider>
    </BrowserRouter>
  )
}
