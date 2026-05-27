import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const CakeIcon = Icons['Cake'] || Icons['HelpCircle'];

export default function Header() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      className="sticky top-0 z-50 w-full px-6 md:px-12 py-4 md:py-5 flex items-center justify-between bg-gradient-to-r from-indigo-500 via-purple-400 to-pink-300 shadow-lg"
    >
      <motion.div
        className="flex items-center gap-3"
        whileHover={{ scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <motion.div
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm shadow-md"
          animate={{ rotate: [0, -8, 8, -4, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
        >
          <CakeIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
        </motion.div>
        <span
          data-imagine-id="header-brand-name"
          className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-sm select-none"
          style={{ fontFamily: "'Baloo 2', Arial, sans-serif" }}
        >
          Age Calculator
        </span>
      </motion.div>

      <motion.span
        data-imagine-id="header-tagline"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35, duration: 0.5, ease: 'easeOut' }}
        className="hidden sm:inline-block text-sm font-semibold text-white/80 tracking-wide bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/25 shadow-sm"
        style={{ fontFamily: "'Baloo 2', Arial, sans-serif" }}
      >
        How old are you, really?
      </motion.span>
    </motion.header>
  );
}
