import { ArrowUp } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { navLinks, personalInfo } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#080D1A]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand & Role */}
          <div className="space-y-3">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#8B5CF6] text-[#F8FAFC] font-bold text-sm shadow-md shadow-[#2563EB]/25">
                DP
              </span>
              <span className="font-heading text-xl font-bold tracking-tight text-[#F8FAFC]">
                DP<span className="text-[#22D3EE]">.</span>
              </span>
            </a>
            <div>
              <p className="text-base font-semibold text-[#F8FAFC]">{personalInfo.name}</p>
              <p className="text-sm text-[#94A3B8]">{personalInfo.role}</p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE] mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Top */}
          <div className="flex flex-col md:items-end justify-between gap-5">
            <div className="md:text-right">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE] mb-3">
                Connect
              </h3>
              <SocialLinks size="sm" className="md:justify-end" />
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-sm font-medium text-[#F8FAFC] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 transition-all cursor-pointer w-fit"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#94A3B8]">
          <p>
            &copy; {CURRENT_YEAR} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-[#94A3B8]/80">
            Crafted with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
