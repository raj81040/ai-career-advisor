import type { AIInsight } from '../types';

export const fetchCareerInsight = async (query: string): Promise<AIInsight> => {
  // Simulate a 3.5-second network/AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 3500));

  // Determine confidence based on query length (just for demo variation)
  const isVague = query.length < 15;

  if (isVague) {
    return {
      query,
      response: "Your query is a bit too broad to provide a highly accurate roadmap. MERN to AI transitions require knowing your specific interests (e.g., LLMs, Computer Vision, or Data Engineering).",
      confidence: {
        score: 42,
        level: 'Low',
        reasoning: "Query lacks specific career goals or current skill depth."
      },
      sources: ["General industry transition data (2025)"],
      actions: [
        { id: '1', label: "Refine Query", intent: 'primary', actionType: 'link' },
        { id: '2', label: "Browse AI Specialties", intent: 'secondary', actionType: 'link' }
      ]
    };
  }

  return {
    query,
    response: "Transitioning from MERN to AI Engineering in Pune is highly viable. Your background in full-stack architecture is perfect for building 'AI Agents'—which require heavy backend logic to wrap around LLM APIs. Focus your next 3 months on Python, LangChain, and RAG architectures rather than pure Machine Learning math.",
    confidence: {
      score: 88,
      level: 'High',
      reasoning: "Matched your MERN background with a 300% spike in 'AI Agent Developer' job postings in Pune tech hubs."
    },
    sources: [
      "LinkedIn Talent Insights (Pune, Q1 2026)",
      "Vercel AI SDK Documentation Trends",
      "Recent job descriptions from Pune startups (Senwell, etc.)"
    ],
    actions: [
      { id: '1', label: "Generate 90-Day Study Plan", intent: 'primary', actionType: 'generate' },
      { id: '2', label: "View Pune AI Job Board", intent: 'secondary', actionType: 'link' }
    ]
  };
};