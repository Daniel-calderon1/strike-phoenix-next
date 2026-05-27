import { useState, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import HeroIntro from '../components/HeroIntro';
import AgeCalcForm from '../components/AgeCalcForm';
import Footer from '../components/Footer';

const API_BASE_URL = '';

export default function Home() {
  const [result, setResult] = useState(null);

  async function handleCalc({ name, birth_year }) {
    const res = await fetch(`${API_BASE_URL}/api/age-calc`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, birth_year }),
    });
    if (!res.ok) throw new Error('Calculation failed');
    const data = await res.json();
    setResult(data);
  }

  function handleReset() {
    setResult(null);
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center w-full">
        <div className="w-full max-w-[640px] mx-auto flex flex-col gap-0">
          <HeroIntro />
          <section className="w-full px-4 py-12">
            <AnimatePresence mode="wait">
              {!result ? (
                <AgeCalcFormWrapper key="form" onResult={setResult} />
              ) : null}
            </AnimatePresence>
            <AnimatePresence mode="wait">
              {result ? (
                <ResultWrapper key="result" result={result} onReset={handleReset} />
              ) : null}
            </AnimatePresence>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function AgeCalcFormWrapper({ onResult }) {
  return <AgeCalcForm onResult={onResult} />;
}

function ResultWrapper({ result, onReset }) {
  const ResultDisplay = lazy(() => import('../components/ResultDisplay'));
  return (
    <Suspense fallback={<div className="flex justify-center py-12"><span className="text-indigo-400 font-semibold">Loading...</span></div>}>
      <ResultDisplay
        name={result?.name}
        age={result?.age}
        onReset={onReset}
      />
    </Suspense>
  );
}
