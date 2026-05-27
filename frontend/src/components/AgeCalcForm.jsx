import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SparklesIcon = Icons['Sparkles'] || Icons['HelpCircle'];
const UserIcon = Icons['User'] || Icons['HelpCircle'];
const CalendarIcon = Icons['Calendar'] || Icons['HelpCircle'];
const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
const PartyPopperIcon = Icons['PartyPopper'] || Icons['HelpCircle'];
const LoaderIcon = Icons['Loader2'] || Icons['HelpCircle'];

const FRIENDLY_MESSAGES = [
  { maxAge: 12, msg: 'Still a little kid at heart! The world is your playground.' },
  { maxAge: 17, msg: 'Teenage years — full of energy and infinite possibility!' },
  { maxAge: 25, msg: 'Young and vibrant! The best adventures are just beginning.' },
  { maxAge: 35, msg: 'In your prime! You have wisdom and energy in perfect balance.' },
  { maxAge: 50, msg: 'Peak of experience. You know things others are still learning.' },
  { maxAge: 65, msg: 'A life richly lived. Your stories could fill a library.' },
  { maxAge: 999, msg: 'Wonderfully seasoned! Age is truly just a number.' },
];

function getFriendlyMessage(age) {
  const entry = FRIENDLY_MESSAGES.find((m) => age <= m.maxAge);
  return entry?.msg ?? 'Every year is a gift!';
}

function ResultDisplay({ name, age }) {
  const message = getFriendlyMessage(age);
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="mt-8 rounded-3xl bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-50 border border-indigo-100 shadow-xl p-8 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.15 }}
        className="flex items-center justify-center mb-4"
      >
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400 shadow-lg">
          <PartyPopperIcon className="text-white" size={32} />
        </span>
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-lg text-indigo-500 font-semibold tracking-wide mb-1"
        data-imagine-id="agecalcform-result-greeting"
      >
        Hey, {name}!
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="text-6xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-400 bg-clip-text text-transparent leading-tight mb-2"
        data-imagine-id="agecalcform-result-age"
      >
        {age}
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="text-base text-slate-500 font-medium mb-0"
        data-imagine-id="agecalcform-result-years-label"
      >
        years young
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="mt-4 text-sm text-slate-600 leading-relaxed"
        data-imagine-id="agecalcform-result-message"
      >
        {message}
      </motion.p>
    </motion.div>
  );
}

export default function AgeCalcForm() {
  const currentYear = new Date().getFullYear();

  const [name, setName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [nameError, setNameError] = useState('');
  const [yearError, setYearError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  function validate() {
    let valid = true;
    if (!name.trim()) {
      setNameError('Please enter your name.');
      valid = false;
    } else {
      setNameError('');
    }
    const yr = parseInt(birthYear, 10);
    if (!birthYear.trim() || isNaN(yr)) {
      setYearError('Please enter a valid year.');
      valid = false;
    } else if (yr < 1900 || yr > currentYear) {
      setYearError(`Year must be between 1900 and ${currentYear}.`);
      valid = false;
    } else {
      setYearError('');
    }
    return valid;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setResult(null);
    if (!validate()) return;
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1100));
    const age = currentYear - parseInt(birthYear, 10);
    setResult({ name: name.trim(), age });
    setIsLoading(false);
  }

  function handleNameChange(e) {
    setName(e.currentTarget.value);
    if (nameError) setNameError('');
    if (result) setResult(null);
  }

  function handleYearChange(e) {
    const val = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 4);
    setBirthYear(val);
    if (yearError) setYearError('');
    if (result) setResult(null);
  }

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-pink-50 to-purple-100 px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-400 to-pink-400 shadow-lg mb-4"
          >
            <SparklesIcon className="text-white" size={28} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="text-4xl font-extrabold text-slate-800 tracking-tight leading-tight"
            data-imagine-id="agecalcform-title"
          >
            How Old Are You?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26 }}
            className="mt-2 text-slate-500 text-base"
            data-imagine-id="agecalcform-subtitle"
          >
            Enter your name and birth year to find out!
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, type: 'spring', stiffness: 240, damping: 22 }}
          className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/60 p-10"
        >
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="age-calc-name"
                className="flex items-center gap-2 text-sm font-semibold text-slate-600 pl-1"
                data-imagine-id="agecalcform-name-label"
              >
                <UserIcon size={15} className="text-indigo-400" />
                Your Name
              </label>
              <input
                id="age-calc-name"
                type="text"
                autoCapitalize="words"
                autoComplete="given-name"
                placeholder="Your Name"
                value={name}
                onChange={handleNameChange}
                disabled={isLoading}
                aria-invalid={!!nameError}
                aria-describedby={nameError ? 'name-error' : undefined}
                className={`w-full rounded-full px-6 py-4 text-base text-slate-800 bg-slate-50 border-2 outline-none transition-all duration-200 placeholder:text-slate-300 focus:bg-white focus:border-indigo-400 focus:shadow-md disabled:opacity-50 ${
                  nameError ? 'border-red-400 bg-red-50 focus:border-red-400' : 'border-slate-200'
                }`}
              />
              <AnimatePresence>
                {nameError && (
                  <motion.p
                    id="name-error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-1 text-xs text-red-500 pl-2"
                    data-imagine-id="agecalcform-name-error"
                  >
                    <AlertCircleIcon size={13} />
                    {nameError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="age-calc-year"
                className="flex items-center gap-2 text-sm font-semibold text-slate-600 pl-1"
                data-imagine-id="agecalcform-year-label"
              >
                <CalendarIcon size={15} className="text-pink-400" />
                Birth Year
              </label>
              <input
                id="age-calc-year"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="e.g. 1990"
                value={birthYear}
                onChange={handleYearChange}
                disabled={isLoading}
                aria-invalid={!!yearError}
                aria-describedby={yearError ? 'year-error' : undefined}
                className={`w-full rounded-full px-6 py-4 text-base text-slate-800 bg-slate-50 border-2 outline-none transition-all duration-200 placeholder:text-slate-300 focus:bg-white focus:border-pink-400 focus:shadow-md disabled:opacity-50 ${
                  yearError ? 'border-red-400 bg-red-50 focus:border-red-400' : 'border-slate-200'
                }`}
              />
              <AnimatePresence>
                {yearError && (
                  <motion.p
                    id="year-error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-1 text-xs text-red-500 pl-2"
                    data-imagine-id="agecalcform-year-error"
                  >
                    <AlertCircleIcon size={13} />
                    {yearError}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={isLoading ? {} : { scale: 1.04, y: -2 }}
              whileTap={isLoading ? {} : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="mt-2 w-full rounded-full py-4 px-8 text-base font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-400 shadow-lg hover:shadow-xl active:shadow-md transition-shadow duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              data-imagine-id="agecalcform-submit-btn"
            >
              {isLoading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                    className="inline-flex"
                  >
                    <LoaderIcon size={18} />
                  </motion.span>
                  <span data-imagine-id="agecalcform-calculating-label">Calculating...</span>
                </>
              ) : (
                <>
                  <SparklesIcon size={18} />
                  <span>Calculate Age!</span>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        <AnimatePresence>
          {result && (
            <ResultDisplay name={result?.name} age={result?.age} />
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
