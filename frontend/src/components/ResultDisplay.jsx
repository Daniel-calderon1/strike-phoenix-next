import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const PartyPopperIcon = Icons['PartyPopper'] || Icons['Smile'];
const RefreshCwIcon = Icons['RefreshCw'] || Icons['RotateCcw'];
const SparklesIcon = Icons['Sparkles'] || Icons['Star'];
const GiftIcon = Icons['Gift'] || Icons['HelpCircle'];

const CONFETTI_PIECES = [
  { id: 0, x: -60, y: -80, rotate: -30, color: 'bg-indigo-400', size: 'w-3 h-3' },
  { id: 1, x: 60, y: -90, rotate: 45, color: 'bg-pink-300', size: 'w-4 h-2' },
  { id: 2, x: -90, y: -50, rotate: 15, color: 'bg-violet-300', size: 'w-2 h-4' },
  { id: 3, x: 90, y: -60, rotate: -60, color: 'bg-amber-300', size: 'w-3 h-3' },
  { id: 4, x: -40, y: -100, rotate: 20, color: 'bg-teal-300', size: 'w-2 h-3' },
  { id: 5, x: 50, y: -110, rotate: -15, color: 'bg-rose-300', size: 'w-4 h-2' },
  { id: 6, x: -110, y: -30, rotate: 50, color: 'bg-indigo-300', size: 'w-3 h-2' },
  { id: 7, x: 110, y: -40, rotate: -45, color: 'bg-fuchsia-300', size: 'w-2 h-4' },
];

const containerVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
      staggerChildren: 0.12,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: -30,
    transition: { duration: 0.35, ease: 'easeIn' },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 22 },
  },
};

const ageNumberVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 320, damping: 14, delay: 0.2 },
  },
};

const confettiVariants = {
  hidden: { opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 },
  visible: (custom) => ({
    opacity: [0, 1, 1, 0],
    scale: [0, 1.2, 1, 0.6],
    x: custom?.x ?? 0,
    y: custom?.y ?? 0,
    rotate: custom?.rotate ?? 0,
    transition: {
      duration: 1.1,
      delay: 0.15,
      ease: 'easeOut',
    },
  }),
};

function ResultDisplay({ name, age, onReset }) {
  const safeName = name?.trim() || 'Friend';
  const safeAge = typeof age === 'number' ? age : parseInt(age, 10);

  const getMessage = (a) => {
    if (a < 13) return 'Still a legend in the making!';
    if (a < 20) return 'Teen spirit is real — own it!';
    if (a < 30) return 'Your twenties are pure magic!';
    if (a < 40) return 'Thriving and absolutely glowing!';
    if (a < 60) return 'Experience looks great on you!';
    return 'A true icon. Age is just a vibe!';
  };

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key="result-display"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative flex flex-col items-center w-full max-w-lg mx-auto px-4 py-2"
        aria-label="Age calculation result"
      >
        <div className="relative w-full">
          {CONFETTI_PIECES.map((piece) => (
            <motion.span
              key={piece?.id}
              custom={piece}
              variants={confettiVariants}
              initial="hidden"
              animate="visible"
              className={`absolute top-1/3 left-1/2 rounded-sm pointer-events-none ${piece?.color ?? 'bg-indigo-300'} ${piece?.size ?? 'w-3 h-3'}`}
              style={{ originX: '50%', originY: '50%' }}
            />
          ))}

          <div
            className="relative z-10 rounded-3xl bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 border border-indigo-100 shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-indigo-100 opacity-40" />
              <div className="absolute -bottom-10 -left-10 w-52 h-52 rounded-full bg-pink-100 opacity-30" />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6 p-10 md:p-12">
              <motion.div variants={childVariants} className="flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md">
                <PartyPopperIcon className="w-8 h-8 text-indigo-500" strokeWidth={1.8} />
              </motion.div>

              <motion.h2
                variants={childVariants}
                data-imagine-id="result-display-greeting"
                className="text-2xl md:text-3xl font-bold text-indigo-800 text-center leading-snug font-nunito"
              >
                Hi, {safeName}!
              </motion.h2>

              <motion.div
                variants={childVariants}
                className="flex flex-col items-center gap-1"
              >
                <span
                  data-imagine-id="result-display-age-label"
                  className="text-sm font-semibold uppercase tracking-widest text-indigo-400 font-nunito"
                >
                  You are
                </span>
                <motion.p
                  variants={ageNumberVariants}
                  data-imagine-id="result-display-age-number"
                  className="text-8xl md:text-9xl font-extrabold bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-400 bg-clip-text text-transparent leading-none select-none font-nunito"
                  aria-label={`${safeAge} years old`}
                >
                  {safeAge}
                </motion.p>
                <span
                  data-imagine-id="result-display-years-label"
                  className="text-sm font-semibold uppercase tracking-widest text-indigo-400 font-nunito"
                >
                  years old
                </span>
              </motion.div>

              <motion.div
                variants={childVariants}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white shadow-sm border border-indigo-100"
              >
                <SparklesIcon className="w-4 h-4 text-pink-400" strokeWidth={2} />
                <p
                  data-imagine-id="result-display-message"
                  className="text-base font-semibold text-indigo-700 font-nunito"
                >
                  {getMessage(safeAge)}
                </p>
                <GiftIcon className="w-4 h-4 text-indigo-400" strokeWidth={2} />
              </motion.div>

              <motion.div variants={childVariants} className="w-full pt-2">
                <motion.button
                  onClick={() => onReset?.()}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  data-imagine-id="result-display-try-again-btn"
                  aria-label="Reset and try again"
                  className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white font-bold text-base shadow-lg shadow-indigo-200 transition-all duration-200 font-nunito"
                >
                  <RefreshCwIcon className="w-5 h-5" strokeWidth={2.2} />
                  Try Again
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}

export default ResultDisplay;
