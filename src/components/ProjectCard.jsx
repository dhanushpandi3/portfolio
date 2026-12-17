import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';
import { Button } from './Button';
import { GithubIcon } from './TechIcon';

function ProjectVisualPlaceholder({ project }) {
  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={`${project.title} preview`}
        className="w-full h-full object-cover"
      />
    );
  }

  const isECheque = project.id === 'e-cheque-split-key';

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#080D1A] via-[#111B30] to-[#080D1A] overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" aria-hidden="true" />
      <div
        className={`absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl ${
          isECheque ? 'bg-[#2563EB]/25' : 'bg-[#8B5CF6]/25'
        }`}
        aria-hidden="true"
      />

      {/* Mock Browser Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white/8 text-[#22D3EE] border border-white/10">
          {isECheque ? 'SSL / Split-Key Flow' : 'Module Architecture'}
        </span>
      </div>

      {/* Center Visual Architecture Diagram */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center gap-3 py-3">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center border border-white/15 shadow-lg ${
            isECheque
              ? 'bg-gradient-to-br from-[#2563EB]/30 to-[#22D3EE]/20 text-[#22D3EE]'
              : 'bg-gradient-to-br from-[#8B5CF6]/30 to-[#2563EB]/20 text-[#A78BFA]'
          }`}
        >
          {isECheque ? <Lock className="w-7 h-7" /> : <ShieldCheck className="w-7 h-7" />}
        </div>
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#94A3B8]">
            {isECheque ? 'User + E-Banker Verification' : 'React • Node • Express • MySQL'}
          </p>
          <p className="text-sm font-medium text-[#F8FAFC] max-w-xs">
            {isECheque
              ? 'Secure E-Cheque Transaction & History Ledger'
              : 'Insurance Web Application Modules'}
          </p>
        </div>
      </div>

      {/* Footer note for easy image replacement */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#94A3B8]">
        <span>Visual Preview Placeholder</span>
        <span className="text-[#22D3EE]/80">Add screenshot in portfolioData.js</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }) {
  const handlePlaceholderAction = (type) => {
    toast.info(
      `${type} link is a configurable placeholder. Add your ${type.toLowerCase()} URL for "${project.title}" in src/data/portfolioData.js.`,
      { toastId: `${project.id}-${type}` }
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="gradient-border-card rounded-3xl overflow-hidden glass-card-hover flex flex-col"
    >
      {/* Project Visual Preview */}
      <div className="h-52 sm:h-56 border-b border-white/10">
        <ProjectVisualPlaceholder project={project} />
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                project.id === 'insurance-web-app'
                  ? 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/35'
                  : 'bg-[#2563EB]/15 text-[#93C5FD] border-[#2563EB]/35'
              }`}
            >
              {project.badge}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] leading-snug">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {project.description}
          </p>

          {project.note && (
            <p className="mt-2.5 text-xs text-[#22D3EE]/90 bg-[#22D3EE]/8 border border-[#22D3EE]/20 rounded-xl px-3 py-2">
              {project.note}
            </p>
          )}

          {/* Key Features */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8] mb-3">
              Key Highlights
            </h4>
            <ul className="space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/90">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Badges */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-[#080D1A]/80 text-[#22D3EE] border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              target="_blank"
              variant="ghost"
              size="sm"
              className="flex-1 sm:flex-initial"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </Button>
          ) : (
            <Button
              onClick={() => handlePlaceholderAction('GitHub')}
              variant="ghost"
              size="sm"
              className="flex-1 sm:flex-initial"
              title="Configurable GitHub repository placeholder"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub (Placeholder)</span>
            </Button>
          )}

          {project.liveDemoUrl ? (
            <Button
              href={project.liveDemoUrl}
              target="_blank"
              variant="secondary"
              size="sm"
              className="flex-1 sm:flex-initial"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </Button>
          ) : (
            <Button
              onClick={() => handlePlaceholderAction('Live Demo')}
              variant="secondary"
              size="sm"
              className="flex-1 sm:flex-initial"
              title="Configurable Live Demo placeholder"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo (Placeholder)</span>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
