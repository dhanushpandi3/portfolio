import { motion } from 'framer-motion';
import { TechIcon } from './TechIcon';

export function SkillCard({ category, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="gradient-border-card rounded-2xl p-6 glass-card-hover flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-2">
          <h3 className="text-lg font-semibold text-[#F8FAFC]">{category.category}</h3>
          <span
            className={`h-2 w-10 rounded-full bg-gradient-to-r ${category.accent}`}
            aria-hidden="true"
          />
        </div>
        <p className="text-xs sm:text-sm text-[#94A3B8] mb-5">{category.description}</p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <div
            key={skill.name}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#080D1A]/75 border border-white/10 hover:border-[#22D3EE]/40 hover:bg-[#111B30] transition-all duration-200 group"
          >
            <TechIcon
              iconKey={skill.iconKey}
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
            />
            <span className="text-xs sm:text-sm font-medium text-[#F8FAFC]">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
