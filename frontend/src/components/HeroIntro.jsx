import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];
const StarIcon = Icons['Star'] || Icons['HelpCircle'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 14,
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 12,
      delay: 0.05,
    },
  },
};

export default function HeroIntro() {
  return (
    <section
      className="relative w-full overflow-hidden"
      aria-label="Hero introduction"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50" />
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-indigo-200 rounded-full opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-200 rounded-full opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-100 rounded-full opacity-30 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20 md:py-28 lg:py-36">
        <motion.div
          className="flex flex-col items-center gap-6 max-w-xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={iconVariants}
            className="flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400 shadow-xl"
            whileHover={{
              scale: 1.12,
              rotate: 8,
              transition: { type: 'spring', stiffness: 300, damping: 10 },
            }}
            aria-hidden="true"
          >
            <SparklesIcon className="w-11 h-11 text-white" strokeWidth={1.8} />
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-indigo-900"
            data-imagine-id="herointro-title"
          >
            How Old Are
            <span className="block bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-400 bg-clip-text text-transparent">
              You?
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-indigo-700 font-medium leading-relaxed max-w-sm"
            data-imagine-id="herointro-subtitle"
          >
            Enter your name and birth year for a fun surprise!
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-sm border border-indigo-100 shadow-md"
            whileHover={{
              scale: 1.04,
              transition: { type: 'spring', stiffness: 300, damping: 12 },
            }}
          >
            <StarIcon className="w-4 h-4 text-pink-400" strokeWidth={2} />
            <span
              className="text-sm font-semibold text-indigo-600 tracking-wide"
              data-imagine-id="herointro-badge"
            >
              Instant age reveal — no signup needed
            </span>
            <StarIcon className="w-4 h-4 text-indigo-400" strokeWidth={2} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
