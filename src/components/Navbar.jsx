import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { navLinks, personalInfo } from '../data/portfolioData';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useScrolled } from '../hooks/useScrolled';
import { Button } from './Button';

const sectionIds = navLinks.map((link) => link.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(20);
  const activeSection = useScrollSpy(sectionIds, 140);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#080D1A]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-15px_rgba(2,6,23,0.9)]'
          : 'bg-[#080D1A]/45 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4"
      >
        {/* Left: Personal Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-lg px-1"
          aria-label="Dhanush Pandi R — Home"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] text-[#F8FAFC] font-bold text-sm tracking-tight shadow-md shadow-[#2563EB]/30 group-hover:scale-105 transition-transform">
            DP
          </span>
          <span className="font-heading text-xl font-bold tracking-tight text-[#F8FAFC]">
            DP<span className="text-[#22D3EE]">.</span>
          </span>
        </a>

        {/* Right: Desktop Links & Resume CTA */}
        <div className="hidden lg:flex items-center gap-1.5">
          <ul className="flex items-center gap-1 mr-3">
            {navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                      isActive
                        ? 'text-[#F8FAFC]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-white/8 border border-[#22D3EE]/30 shadow-[0_0_16px_-6px_rgba(34,211,238,0.6)]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <Button
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeDownloadName}
            variant="primary"
            size="sm"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl glass-card text-[#F8FAFC] hover:border-[#22D3EE]/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#080D1A]/95 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-4 py-5 space-y-2">
              {navLinks.map((link, index) => {
                const isActive = location.pathname === '/' && activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#2563EB]/25 to-[#8B5CF6]/20 text-[#22D3EE] border border-[#22D3EE]/30'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}

              <div className="pt-3 border-t border-white/10">
                <Button
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeDownloadName}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
