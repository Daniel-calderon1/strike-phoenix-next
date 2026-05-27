import { motion, AnimatePresence } from 'framer-motion';

/**
 * Props:
 *  - result: { years: number, months: number, days: number } | null
 *  - label: string – optional heading override
 */
export default function ResultCard({ result, label = 'Your Age' }) {
  return (
    <AnimatePresence>
      {result && (
        <motion.div
          key="result"
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 40 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="w-full rounded-[2.5rem] shadow-2xl p-8 text-center"
          style={{
            background: 'linear-gradient(135deg, #EEF2FF 0%, #FDE8EC 100%)',
          }}
        >
          <p
            className="text-lg font-bold text-[#4F46E5] mb-4 tracking-wide uppercase"
            style={{ fontFamily: "'Baloo 2', Arial, sans-serif" }}
          >
            🎊 {label} 🎊
          </p>

          <div className="flex justify-center gap-6 flex-wrap">
            {[
              { value: result.years, unit: 'Years' },
              { value: result.months, unit: 'Months' },
              { value: result.days, unit: 'Days' },
            ].map(({ value, unit }) => (
              <motion.div
                key={unit}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
                className="flex flex-col items-center bg-white rounded-3xl px-6 py-4 shadow-lg min-w-[80px]"
              >
                <span
                  className="text-4xl font-extrabold text-[#4F46E5]"
                  style={{ fontFamily: "'Baloo 2', Arial, sans-serif" }}
                >
                  {value}
                </span>
                <span className="text-sm font-semibold text-[#A5B4FC] mt-1">{unit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
