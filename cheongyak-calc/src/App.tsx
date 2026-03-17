import { useState } from 'react';
import { calcScore, type ScoreResult } from './utils/score';
import Intro from './pages/Intro';
import StepHomeless from './pages/StepHomeless';
import StepDependents from './pages/StepDependents';
import StepSubscription from './pages/StepSubscription';
import Result from './pages/Result';

export default function App() {
  const [step, setStep] = useState(0);
  const [homelessYears, setHomelessYears] = useState(0);
  const [dependents, setDependents] = useState(0);
  const [subscriptionMonths, setSubscriptionMonths] = useState(0);
  const [result, setResult] = useState<ScoreResult | null>(null);

  const handleStart = () => setStep(1);

  const handleHomelessNext = (years: number) => {
    setHomelessYears(years);
    setStep(2);
  };

  const handleDependentsNext = (count: number) => {
    setDependents(count);
    setStep(3);
  };

  const handleSubscriptionNext = (months: number) => {
    setSubscriptionMonths(months);
    const r = calcScore(homelessYears, dependents, months);
    try {
      localStorage.setItem(
        'cheongyak-last',
        JSON.stringify({ homelessYears, dependents, subscriptionMonths: months, result: r })
      );
    } catch {
      // localStorage not available (private mode, quota exceeded, etc.)
    }
    setResult(r);
    setStep(4);
  };

  const handleReset = () => {
    setStep(0);
    setHomelessYears(0);
    setDependents(0);
    setSubscriptionMonths(0);
    setResult(null);
  };

  if (step === 0) return <Intro onStart={handleStart} />;
  if (step === 1)
    return (
      <StepHomeless
        initialYears={homelessYears}
        onNext={handleHomelessNext}
      />
    );
  if (step === 2)
    return (
      <StepDependents
        initialCount={dependents}
        onNext={handleDependentsNext}
        onBack={() => setStep(1)}
      />
    );
  if (step === 3)
    return (
      <StepSubscription
        initialMonths={subscriptionMonths}
        onNext={handleSubscriptionNext}
        onBack={() => setStep(2)}
      />
    );
  if (step === 4 && result !== null)
    return <Result result={result} onReset={handleReset} />;

  return null;
}
