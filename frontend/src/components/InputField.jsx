import { motion } from 'framer-motion';

/**
 * Props:
 *  - label: string
 *  - id: string
 *  - type: string
 *  - value: string
 *  - onChange: fn
 *  - min / max: string
 *  - error: string
 *  - placeholder: string
 */
export default function InputField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  min,
  max,
  error = '',
  placeholder = '',
}) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label
          htmlFor={id}
          className="font-bold text-[#4F46E5] text-sm tracking-wide"
          style={{ fontFamily: "'Baloo 2', Arial, sans-serif" }}
        >
          {label}
        </label>
      )}
      <motion.input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        placeholder={placeholder}
        whileFocus={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`rounded-full border-2 px-5 py-3 text-base font-medium outline-none transition-colors duration-200 shadow-sm
          ${error
            ? 'border-[#FDA4AF] bg-pink-50 focus:border-[#f43f5e]'
            : 'border-[#A5B4FC] bg-indigo-50 focus:border-[#4F46E5]'
          }`}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs text-[#f43f5e] font-semibold pl-3"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
