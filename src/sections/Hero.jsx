import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Code2, Download, Mail, Sparkles, Terminal, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { SocialLinks } from '../components/SocialLinks';
import { TechIcon } from '../components/TechIcon';
import { heroFloatingBadges, personalInfo } from '../data/portfolioData';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.animatedRoles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            {/* Introductory Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border-[#22D3EE]/30 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#22D3EE]">
                {personalInfo.availabilityBadge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="text-gradient block sm:inline">
                {personalInfo.name}
              </span>
            </h1>

            {/* Profession + Rotating Title */}
            <div className="mt-4 space-y-2">
              <p className="text-xl sm:text-2xl lg:text-[1.7rem] font-semibold text-[#F8FAFC]">
                {personalInfo.role}
              </p>

              <div className="h-9 flex items-center justify-center lg:justify-start gap-2 text-base sm:text-lg font-medium">
                <Terminal className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span className="text-[#94A3B8]">Specializing as</span>
                <div className="relative inline-flex items-center min-w-[205px] h-7 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={personalInfo.animatedRoles[roleIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="font-semibold text-gradient-accent"
                    >
                      {personalInfo.animatedRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {personalInfo.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Button href="#projects" variant="primary" size="lg" className="w-full sm:w-auto">
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeDownloadName}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </Button>

              <Button href="#contact" variant="ghost" size="lg" className="w-full sm:w-auto">
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Button>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
                Connect
              </span>
              <SocialLinks showLabels={false} />
            </div>
          </motion.div>

          {/* Right Column — Developer Profile Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] pt-6 pb-8 px-4">
              {/* Outer Ambient Glow */}
              <div
                className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#2563EB]/30 via-[#8B5CF6]/25 to-[#22D3EE]/30 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Profile Card Container */}
              <div className="relative glass-card rounded-3xl p-6 sm:p-7 border border-white/15 shadow-2xl">
                {/* Glowing Gradient Circular Frame */}
                <div className="relative mx-auto w-52 h-52 sm:w-60 sm:h-60 rounded-full p-[3px] bg-gradient-to-tr from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] shadow-[0_0_40px_-8px_rgba(34,211,238,0.45)]">
                  <div className="w-full h-full rounded-full bg-[#080D1A] overflow-hidden flex flex-col items-center justify-center relative">
                    {personalInfo.profileImageUrl && !imgError ? (
                      <>
                        <img
                          src={personalInfo.profileImageUrl}
                          alt={personalInfo.name}
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover object-top scale-[1.03]"
                        />
                        <div
                          className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/15 shadow-[inset_0_0_24px_rgba(8,13,26,0.35)] pointer-events-none"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      /* Clean Profile Image Placeholder */
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#111B30] to-[#080D1A] p-6 text-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2563EB]/25 to-[#8B5CF6]/25 border border-[#22D3EE]/35 flex items-center justify-center mb-3 shadow-inner">
                          <UserRound className="w-10 h-10 text-[#22D3EE]" />
                        </div>
                        <span className="font-heading text-xl font-bold tracking-tight text-[#F8FAFC]">
                          DP<span className="text-[#22D3EE]">.</span>
                        </span>
                        <span className="mt-1 text-[11px] font-medium text-[#94A3B8]">
                          Profile Photo Placeholder
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mini Developer Status Card inside Frame */}
                <div className="mt-6 rounded-2xl bg-[#080D1A]/85 border border-white/10 p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-[#22D3EE]" />
                      <span className="text-xs font-semibold text-[#F8FAFC]">
                        Full Stack Architecture
                      </span>
                    </div>
                    <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  </div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    Python &bull; Flask &bull; Django &bull; React.js &bull; Node.js &bull; MySQL
                  </p>
                </div>

                {/* Floating Technology Badges */}
                {heroFloatingBadges.map((badge, index) => (
                  <motion.div
                    key={badge.name}
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 3.4 + index * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.35,
                    }}
                    className={`absolute ${badge.position} z-20 flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#111B30]/92 backdrop-blur-md border border-white/15 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)]`}
                  >
                    <TechIcon iconKey={badge.iconKey} className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold text-[#F8FAFC] whitespace-nowrap">
                      {badge.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
