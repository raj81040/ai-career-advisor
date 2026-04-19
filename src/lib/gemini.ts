import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import type { AIInsight } from "../types";
import { mockStreamCareerInsight } from './mockStream';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
  console.warn("No Gemini API key found; falling back to mock data.");
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

const USE_MOCK = true; // 👈 Set to false if you have quota and want real API

const schema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    response: { type: SchemaType.STRING },
    confidence: {
      type: SchemaType.OBJECT,
      properties: {
        score: { type: SchemaType.NUMBER },
        level: { type: SchemaType.STRING },
        reasoning: { type: SchemaType.STRING },
      },
      required: ["score", "level", "reasoning"],
    },
    sources: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
    },
    actions: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          id: { type: SchemaType.STRING },
          label: { type: SchemaType.STRING },
          intent: { type: SchemaType.STRING },
        },
        required: ["id", "label", "intent"],
      },
    },
  },
  required: ["response", "confidence", "sources", "actions"],
};

// Real streaming implementation (only used if USE_MOCK = false)
async function* realStreamCareerInsight(
  query: string
): AsyncGenerator<Partial<AIInsight> & { done: boolean }> {
  if (!genAI) throw new Error("Gemini API not initialized");
  
  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  const prompt = buildPrompt(query);
  const result = await model.generateContentStream(prompt);
  let accumulatedText = "";

  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    accumulatedText += chunkText;

    try {
      const partial = JSON.parse(accumulatedText) as AIInsight;
      yield { ...partial, done: false };
    } catch {
      yield { response: accumulatedText, done: false };
    }
  }

  try {
    const final = JSON.parse(accumulatedText) as AIInsight;
    yield { ...final, done: true };
  } catch (e) {
    throw new Error("Failed to parse final AI response");
  }
}

// Helper prompt builder (used by both mock and real)
function buildPrompt(query: string): string {
  return `
    You are an expert Career Strategist specializing in the Indian tech market (Pune/Mumbai).
    Analyze this query: "${query}"

    Provide specific, data-driven advice.
    - If the query is vague, set confidence.score between 20-55 and explain why.
    - If detailed, set confidence.score 70-95.
    - Mention local trends if applicable.

    Return valid JSON:
    {
      "response": string,
      "confidence": { "score": number, "level": "High|Medium|Low", "reasoning": string },
      "sources": string[],
      "actions": { "id": string, "label": string, "intent": "primary"|"secondary" }[]
    }
  `;
}

// Exported conditional stream generator
export const streamCareerInsight = USE_MOCK
  ? mockStreamCareerInsight
  : realStreamCareerInsight;