// InsightCard.tsx
import { AlertCircle, CheckCircle2, ChevronRight, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { AIInsight } from '../types'; // 👈 import the type

interface InsightCardProps {
  insight: AIInsight;
  onAction: (actionLabel: string) => void;
}

export function InsightCard({ insight, onAction }: InsightCardProps) {
  const isHighConfidence = insight.confidence.score >= 60;
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
      {/* Header with query and confidence */}
      <div className="border-b border-slate-100 p-4 bg-slate-50/50 flex justify-between items-start">
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Original Query</p>
          <p className="text-slate-800 font-medium">"{insight.query}"</p>
        </div>

        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${
          isHighConfidence
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-amber-50 text-amber-700 border-amber-200'
        }`}>
          {isHighConfidence ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {insight.confidence.score}% Confidence
        </div>
      </div>

      {/* Low confidence warning banner */}
      {!isHighConfidence && (
        <div className="bg-amber-50/50 border-b border-amber-100 px-4 py-2 text-sm text-amber-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>Low confidence: {insight.confidence.reasoning}</span>
        </div>
      )}

      {/* Main Response */}
      <div className="p-6">
        <p className="text-slate-700 leading-relaxed text-lg mb-6 whitespace-pre-wrap">
          {insight.response}
        </p>

        {/* Collapsible Explainability Section */}
        <div className="border-t border-slate-100 pt-4">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <Info className="w-4 h-4" />
            How we arrived at this
            {showDetails ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showDetails && (
            <div className="mt-3 bg-slate-50 rounded-lg p-4 text-sm border border-slate-100 animate-in slide-in-from-top-2 duration-200">
              <p className="font-medium text-slate-700 mb-1">Reasoning</p>
              <p className="text-slate-600 mb-3 italic">"{insight.confidence.reasoning}"</p>

              <p className="font-medium text-slate-700 mb-1">Sources & Methodology</p>
              <ul className="list-disc pl-5 text-slate-500 space-y-1">
                {insight.sources.map((source: string, i: number) => (
                  <li key={i}>{source}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-6">
          {insight.actions.map((action) => (
            <button
              key={action.id}
              onClick={() => onAction(action.label)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all active:scale-95 ${
                action.intent === 'primary'
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-100'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {action.label}
              {action.intent === 'primary' && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}