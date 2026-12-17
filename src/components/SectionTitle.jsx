import { motion } from 'framer-motion';

export function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 sm:mb-14 ${isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-semibold tracking-widest uppercase rounded-full bg-[#111B30]/90 text-[#22D3EE] border border-[#22D3EE]/25 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#F8FAFC] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] ${
          isCenter ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  );
}
