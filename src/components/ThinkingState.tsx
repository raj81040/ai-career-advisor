import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

const steps = [
  "Analyzing your tech stack...",
  "Cross-referencing Pune job market data...",
  "Calculating skill transition gaps...",
  "Formulating actionable roadmap..."
];

export function ThinkingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 800); // Change step every 800ms
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto p-6 rounded-xl bg-slate-50 border border-slate-100 shadow-sm animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-4 text-indigo-600">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="font-medium">Pathfinder is thinking...</span>
      </div>
      <div className="space-y-2">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`text-sm transition-all duration-300 ${
              index === currentStep
                ? 'text-slate-800 font-medium translate-x-2'
                : index < currentStep
                ? 'text-slate-400'
                : 'text-transparent'
            }`}
          >
            {index < currentStep ? '✓ ' : index === currentStep ? '→ ' : ''}
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}