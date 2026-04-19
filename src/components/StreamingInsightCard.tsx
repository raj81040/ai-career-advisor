// components/StreamingInsightCard.tsx
import { Loader2 } from 'lucide-react';
import type { AIInsight } from '../types';

interface StreamingInsightCardProps {
  partial: Partial<AIInsight>;
  query: string;
}

export function StreamingInsightCard({ partial, query }: StreamingInsightCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl bg-white border border-slate-200 shadow-sm p-6 animate-in fade-in duration-300">
      <div className="mb-4">
        <p className="text-xs text-slate-500 uppercase tracking-wider">Original Query</p>
        <p className="text-slate-800 font-medium">"{query}"</p>
      </div>

      <div className="relative">
        <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
          {partial.response || "..."}
          <span className="inline-block w-2 h-4 ml-1 bg-indigo-400 animate-pulse" />
        </p>
        <div className="flex items-center gap-2 mt-4 text-sm text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Generating full analysis...</span>
        </div>
      </div>

      {partial.confidence && (
        <div className="mt-4 p-3 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-500">
            Preliminary confidence: {partial.confidence.score}%
          </p>
        </div>
      )}
    </div>
  );
}