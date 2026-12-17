import { motion } from 'framer-motion';
import { BadgeCheck, Building2, Calendar } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { certificationsData } from '../data/portfolioData';

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Verified technical training in Python Full Stack Development."
        />

        <div className="max-w-3xl mx-auto">
          {certificationsData.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="gradient-border-card rounded-3xl p-7 sm:p-9 glass-card-hover relative overflow-hidden"
            >
              <div
                className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#22D3EE]/10 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB]/25 via-[#8B5CF6]/25 to-[#22D3EE]/25 border border-[#22D3EE]/35 flex items-center justify-center shrink-0 shadow-lg">
                  <BadgeCheck className="w-7 h-7 text-[#22D3EE]" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                      Professional Certificate
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080D1A]/80 border border-white/10 text-xs font-medium text-[#94A3B8]">
                      <Calendar className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      {cert.duration}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm sm:text-base font-medium text-[#94A3B8]">
                    <Building2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{cert.institution}</span>
                  </p>

                  {cert.credentialNote && (
                    <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed pt-4 border-t border-white/10">
                      {cert.credentialNote}
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
