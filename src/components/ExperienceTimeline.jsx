import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';

export function ExperienceTimeline({ items }) {
  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Vertical Accent Line */}
      <div
        className="hidden sm:block absolute left-6 top-3 bottom-3 w-px bg-gradient-to-b from-[#2563EB] via-[#22D3EE] to-[#8B5CF6]/30"
        aria-hidden="true"
      />

      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative sm:pl-16"
          >
            {/* Timeline Node */}
            <div
              className="hidden sm:flex absolute left-2 top-6 w-8 h-8 rounded-full bg-[#080D1A] border-2 border-[#22D3EE] items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.45)]"
              aria-hidden="true"
            >
              <Briefcase className="w-3.5 h-3.5 text-[#22D3EE]" />
            </div>

            <div className="gradient-border-card rounded-3xl p-6 sm:p-8 glass-card-hover">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 mb-2.5 text-xs font-semibold rounded-full bg-[#2563EB]/15 text-[#22D3EE] border border-[#22D3EE]/30">
                    {item.type}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {item.position}
                  </h3>
                  <p className="mt-1 flex items-center gap-2 text-sm sm:text-base font-medium text-[#94A3B8]">
                    <MapPin className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                    <span>{item.organization}</span>
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#080D1A]/80 border border-white/10 text-xs sm:text-sm font-medium text-[#F8FAFC] w-fit">
                  <Calendar className="w-4 h-4 text-[#22D3EE]" />
                  <span>{item.duration}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#F8FAFC]/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-lg bg-[#080D1A]/80 text-[#94A3B8] border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
