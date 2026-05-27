import { motion } from 'framer-motion';

/**
 * Props:
 *  - children: node
 *  - onClick: fn
 *  - type: 'button' | 'submit' | 'reset'
 *  - disabled: bool
 *  - variant: 'primary' | 'secondary'
 *  - className: string (extra classes)
 */
export default function Button({
  children,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
  className = '',
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-bold text-lg px-8 py-3 rounded-full shadow-lg focus:outline-none focus:ring-4 transition-colors duration-200 select-none cursor-pointer';

  const variants = {
    primary:
      'bg-[#4F46E5] text-white hover:bg-[#3730a3] focus:ring-[#A5B4FC] disabled:opacity-50',
    secondary:
      'bg-[#A5B4FC] text-[#1e1b4b] hover:bg-[#818cf8] focus:ring-[#FDA4AF] disabled:opacity-50',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.07 }}
      whileTap={{ scale: disabled ? 1 : 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}
    >
      {children}
    </motion.button>
  );
}
