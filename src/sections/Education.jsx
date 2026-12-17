import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { educationData } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Academic Background"
          title="Education"
          subtitle="Strong computer science foundation built through consistent academic performance."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Connector */}
          <div
            className="hidden sm:block absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-[#2563EB] via-[#8B5CF6] to-[#22D3EE]/30"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative sm:pl-16"
              >
                {/* Node */}
                <div
                  className="hidden sm:flex absolute left-2 top-7 w-8 h-8 rounded-full bg-[#080D1A] border-2 border-[#8B5CF6] items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                  aria-hidden="true"
                >
                  <GraduationCap className="w-4 h-4 text-[#22D3EE]" />
                </div>

                <div className="gradient-border-card rounded-3xl p-6 sm:p-7 glass-card-hover">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-2 text-sm sm:text-base text-[#94A3B8]">
                        <MapPin className="w-4 h-4 text-[#22D3EE] shrink-0" />
                        <span>{edu.institution}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080D1A]/85 border border-white/10 text-xs sm:text-sm font-medium text-[#F8FAFC]">
                        <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                        {edu.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#2563EB]/20 to-[#8B5CF6]/20 border border-[#22D3EE]/30 text-xs sm:text-sm font-semibold text-[#22D3EE]">
                        <Award className="w-3.5 h-3.5" />
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
