import { motion } from 'framer-motion';

const variantStyles = {
  primary:
    'bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#8B5CF6] text-[#F8FAFC] shadow-lg shadow-[#2563EB]/25 hover:shadow-[#8B5CF6]/35 border border-white/10',
  secondary:
    'bg-[#111B30]/80 text-[#F8FAFC] border border-[#22D3EE]/35 hover:border-[#22D3EE]/70 hover:bg-[#111B30] shadow-md shadow-[#22D3EE]/10',
  ghost:
    'bg-white/5 text-[#F8FAFC] border border-white/10 hover:bg-white/10 hover:border-white/25',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm rounded-lg gap-2',
  md: 'px-5 py-2.5 text-sm sm:text-base rounded-xl gap-2.5',
  lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const baseClasses = `inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] disabled:opacity-60 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        onClick={onClick}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className={baseClasses}
      {...props}
    >
      {children}
    </motion.button>
  );
}
