import { Search, CornerDownLeft, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface QueryInputProps {
  query: string;
  setQuery: (val: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export function QueryInput({ query, setQuery, onSearch, isLoading }: QueryInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) onSearch();
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="w-full max-w-2xl group relative transition-all duration-300"
    >
      <div className={cn(
        "relative flex items-center bg-white rounded-2xl border transition-all duration-300 shadow-sm",
        "focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500 border-slate-200",
        isLoading && "opacity-60 grayscale-[0.5] pointer-events-none"
      )}>
        <Search className="absolute left-4 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about AI career paths in Pune..."
          className="w-full pl-12 pr-24 py-5 bg-transparent text-slate-800 placeholder:text-slate-400 outline-none text-lg"
        />

        <div className="absolute right-3 flex items-center gap-2">
          {query && !isLoading && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 transition-all shadow-sm"
          >
            <span className="hidden sm:inline">Analyze</span>
            <CornerDownLeft className="w-4 h-4 opacity-60" />
          </button>
        </div>
      </div>
      
      {/* Visual Hint for the User */}
      <p className="mt-3 text-center text-xs text-slate-400 font-medium">
        Press <kbd className="px-1.5 py-0.5 rounded border border-slate-200 bg-white font-sans">Enter</kbd> to start the career analysis
      </p>
    </form>
  );
}