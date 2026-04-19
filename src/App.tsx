import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { AppState, AIInsight } from './types';
import { streamCareerInsight } from './lib/gemini'; // ✅ import the streaming function
import { ThinkingState } from './components/ThinkingState';
import { InsightCard } from './components/InsightCard';
import { QueryInput } from './components/QueryInput';
import { StreamingInsightCard } from './components/StreamingInsightCard';

function App() {
  const [state, setState] = useState<AppState>('idle');
  const [query, setQuery] = useState('');
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [partialInsight, setPartialInsight] = useState<Partial<AIInsight> | null>(null);

  const performSearch = async (searchQuery: string) => {
    setState('streaming');
    setInsight(null);
    setPartialInsight(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const stream = streamCareerInsight(searchQuery);
      for await (const partial of stream) {
        if (partial.done) {
          const finalInsight = { ...partial, query: searchQuery } as AIInsight;
          setInsight(finalInsight);
          setState('complete');
        } else {
          setPartialInsight({ ...partial, query: searchQuery });
        }
      }
    } catch (error) {
      console.error("AI Error: ", error);
      setState('error');
    }
  };

  const handleFollowUp = (actionLabel: string) => {
    const contextualQuery = `Regarding "${actionLabel}" for my transition: ${query}`;
    setQuery(contextualQuery);
    performSearch(contextualQuery);
  };

  // Disable input when loading or streaming
  const isLoading = state === 'processing' || state === 'streaming';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-6 py-4 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-indigo-600" />
        <h1 className="font-semibold text-lg tracking-tight">Pathfinder AI</h1>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
        {state === 'idle' && (
          <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Design your next move.
            </h2>
            <p className="text-slate-500 text-lg max-w-lg mx-auto leading-relaxed">
              Get precise career intelligence and roadmap transitions with algorithmic confidence.
            </p>
          </div>
        )}

        <div className={`w-full flex justify-center transition-all duration-700 ease-in-out ${state !== 'idle' ? 'scale-95 opacity-90' : 'scale-100 opacity-100'
          }`}>
          <QueryInput
            query={query}
            setQuery={setQuery}
            onSearch={() => performSearch(query)}
            isLoading={isLoading}
          />
        </div>

        <div className="w-full mt-12 flex flex-col items-center">
          {(state === 'processing' || state === 'streaming') && !partialInsight && (
            <ThinkingState />
          )}

          {state === 'streaming' && partialInsight && (
            <StreamingInsightCard partial={partialInsight} query={query} />
          )}

          {state === 'complete' && insight && (
            <InsightCard insight={insight} onAction={handleFollowUp} />
          )}

          {state === 'error' && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-8 rounded-2xl text-center shadow-sm max-w-md animate-in zoom-in duration-300">
              <p className="font-bold text-lg mb-2">Analysis Interrupted</p>
              <p className="text-sm opacity-80 mb-6">Check your API key or network connection and try again.</p>
              <button
                onClick={() => setState('idle')}
                className="px-6 py-2 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors shadow-lg shadow-red-100"
              >
                Reset Interface
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;