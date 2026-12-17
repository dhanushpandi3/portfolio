import { motion } from 'framer-motion';

const particles = [
  { id: 1, top: '12%', left: '10%', size: 4, duration: 7, delay: 0 },
  { id: 2, top: '24%', left: '84%', size: 5, duration: 9, delay: 1 },
  { id: 3, top: '46%', left: '18%', size: 3, duration: 8, delay: 2 },
  { id: 4, top: '58%', left: '78%', size: 4, duration: 10, delay: 0.5 },
  { id: 5, top: '76%', left: '26%', size: 5, duration: 11, delay: 1.5 },
  { id: 6, top: '86%', left: '88%', size: 3, duration: 8.5, delay: 2.5 },
  { id: 7, top: '34%', left: '52%', size: 3, duration: 9.5, delay: 1.2 },
  { id: 8, top: '68%', left: '58%', size: 4, duration: 7.5, delay: 0.8 },
];

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80" />

      {/* Top-left blue glow */}
      <motion.div
        animate={{ opacity: [0.35, 0.5, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-[#2563EB]/20 blur-[130px]"
      />

      {/* Mid-right purple glow */}
      <motion.div
        animate={{ opacity: [0.28, 0.42, 0.28], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/3 -right-40 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full bg-[#8B5CF6]/18 blur-[130px]"
      />

      {/* Bottom cyan glow */}
      <motion.div
        animate={{ opacity: [0.2, 0.32, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-32 left-1/3 w-[360px] h-[360px] rounded-full bg-[#22D3EE]/12 blur-[120px]"
      />

      {/* Subtle ambient particles */}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.65, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
          className="absolute rounded-full bg-[#22D3EE]/70 shadow-[0_0_10px_rgba(34,211,238,0.6)]"
        />
      ))}
    </div>
  );
}
