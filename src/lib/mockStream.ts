// lib/mockStream.ts
import type { AIInsight } from '../types';

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function* mockStreamCareerInsight(
  query: string
): AsyncGenerator<Partial<AIInsight> & { done: boolean }> {
  const isVague = query.length < 20;

  const fullResponse: AIInsight = isVague
    ? {
        query,
        response: `Your query "${query}" is quite broad. To give you a precise career roadmap, I need more specifics about your current role, tech stack, and target position. For example, are you a frontend developer looking to move into AI engineering? Mentioning your location (e.g., Pune) helps me tailor local job market insights.`,
        confidence: {
          score: 38,
          level: 'Low',
          reasoning: 'Query lacks specific career details; confidence would improve with concrete context.',
        },
        sources: ['General Indian Tech Career Trends 2026'],
        actions: [
          { id: '1', label: 'Refine My Query', intent: 'primary', actionType: 'link' }, // ✅ added actionType
          { id: '2', label: 'See Example Queries', intent: 'secondary', actionType: 'link' },
        ],
      }
    : {
        query,
        response: `Based on your MERN stack background and interest in AI engineering in Pune, here's a focused 3‑month transition plan. Start with Python fundamentals and LangChain for building LLM‑powered agents. Your full‑stack experience gives you an edge in deploying AI applications. Pune startups like Mindstix and Quick Heal are actively hiring AI engineers with web development skills.`,
        confidence: {
          score: 86,
          level: 'High',
          reasoning: 'Matched MERN skills with 45+ AI engineer job postings in Pune (Q1 2026).',
        },
        sources: [
          'LinkedIn Talent Insights (Pune, Q1 2026)',
          'Stack Overflow Developer Survey 2026',
          'Naukri.com AI/ML Job Trends',
        ],
        actions: [
          { id: '1', label: 'Generate 90-Day Study Plan', intent: 'primary', actionType: 'generate' },
          { id: '2', label: 'View Pune AI Job Board', intent: 'secondary', actionType: 'link' },
        ],
      };

  // Simulate streaming by breaking the response into chunks
  const words = fullResponse.response.split(' ');
  const chunkSize = 4;

  for (let i = 0; i < words.length; i += chunkSize) {
    const partialResponse = words.slice(0, i + chunkSize).join(' ');
    yield {
      response: partialResponse,
      done: false,
    };
    await sleep(120);
  }

  // Finally yield the complete structured object
  yield {
    ...fullResponse,
    done: true,
  };
}