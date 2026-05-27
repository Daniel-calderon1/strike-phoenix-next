import { motion } from 'framer-motion';

/**
 * Props:
 *  - children: node
 *  - className: string
 *  - animate: bool – whether to apply pop-in animation (default true)
 */
export default function Card({ children, className = '', animate = true }) {
  const base =
    'bg-white rounded-[2.5rem] shadow-2xl p-8 w-full max-w-lg mx-auto';

  if (!animate) {
    return <div className={`${base} ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 32 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`${base} ${className}`}
    >
      {children}
    </motion.div>
  );
}
