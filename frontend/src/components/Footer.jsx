import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full px-4 pb-8 pt-2"
    >
      <div
        className="max-w-screen-sm mx-auto rounded-3xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border border-indigo-100 shadow-lg py-8 px-10 flex flex-col items-center gap-3"
      >
        <motion.div
          whileHover={{ scale: 1.15, rotate: 12 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          className="text-indigo-400"
        >
          <SparklesIcon size={22} strokeWidth={1.8} aria-hidden="true" />
        </motion.div>

        <p
          data-imagine-id="footer-brand"
          className="text-sm font-semibold tracking-wide text-indigo-400 font-outfit"
        >
          delta-wave-alpha
        </p>

        <p
          data-imagine-id="footer-tagline"
          className="text-xs text-indigo-300 tracking-widest uppercase font-outfit"
        >
          Made for fun by Imagine.bo
        </p>
      </div>
    </motion.footer>
  );
}
