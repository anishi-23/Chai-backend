import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FloatingNavbar } from '../components/FloatingNavbar'
import { MeshLogo } from '../components/MeshLogo'
import { PageTransition } from '../components/PageTransition'
import { ConstellationHero } from '../components/landing/ConstellationHero'
import { OrbitalSection } from '../components/landing/OrbitalSection'
import { FeedPreviewSection } from '../components/landing/FeedPreviewSection'
import { WorkspaceShowcaseSection } from '../components/landing/WorkspaceShowcaseSection'

export function LandingPage() {
  const [navVariant, setNavVariant] = useState('dark')

  // Smoothly switch the floating pill navbar between dark & light as the user scrolls
  useEffect(() => {
    const onScroll = () => {
      const orbital = document.getElementById('orbital')
      const showcase = document.getElementById('workspace-showcase')
      if (!orbital || !showcase) return
      const y = window.scrollY + 80
      const orbitalTop = orbital.offsetTop
      const showcaseTop = showcase.offsetTop
      setNavVariant(y >= orbitalTop && y < showcaseTop ? 'light' : 'dark')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <PageTransition className="min-h-screen bg-[#0a0a0b]">
      <FloatingNavbar variant={navVariant} />
      <main>
        <ConstellationHero />
        <OrbitalSection />
        <FeedPreviewSection />
        <WorkspaceShowcaseSection />
      </main>

      <footer className="border-t border-white/[0.08] bg-[#0a0a0b] py-10 px-6">
        <div className="mx-auto max-w-[1260px] flex flex-col sm:flex-row items-center justify-between gap-4">
          <MeshLogo size="sm" />
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#8d8881]">
            <Link to="/login" className="hover:text-white transition">Sign In</Link>
            <Link to="/register" className="hover:text-white transition">Register</Link>
            <Link to="/dashboard" className="hover:text-white transition">Workspace</Link>
            <Link to="/channel" className="hover:text-white transition">Channel</Link>
            <Link to="/history" className="hover:text-white transition">History</Link>
            <Link to="/routes" className="hover:text-white transition">API Routes</Link>
          </div>
          <p className="text-xs text-[#615d57]">ProfileHub frontend · ChaiAurBackend</p>
        </div>
      </footer>
    </PageTransition>
  )
}
