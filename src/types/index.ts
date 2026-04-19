// 1. The Core UI States
// This will drive our UI transitions (e.g., hiding the search bar, showing loaders)
export type AppState = 'idle' | 'processing' | 'streaming' | 'complete' | 'error';

// 2. Confidence Signals
// Maps the numerical score to a UI-friendly label
export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface ConfidenceSignal {
  score: number; // e.g., 85
  level: ConfidenceLevel;
  reasoning: string; // The "lightweight explanation" required by the brief
}

// 3. Recommended Actions
// Defines the shape of the "what to do next" buttons
export interface Action {
  id: string;
  label: string;
  intent: 'primary' | 'secondary'; // Helps us style the primary action differently
  actionType: 'link' | 'copy' | 'generate'; 
}

// 4. The Main Insight Object
// This is the final structured data we want our AI to produce
export interface AIInsight {
  query: string;
  response: string; // The actual advice
  confidence: ConfidenceSignal;
  sources: string[]; // Data points to build trust
  actions: Action[];
}