'use server';

import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { ExtractionSchema } from '@/lib/schemas';

export async function extractHealthData(conversationHistory: { role: string; content: string }[]) {
    // Convert chat UI messages to a format compatible with the SDK
    // We use 'as any' here to bypass strict type unions from the AI SDK which can be tricky with simple objects
    const messages = [
        {
            role: 'system',
            content: `You are an expert medical scribe AI. 
      Your goal is to extract structured health data from a casual conversation.
      
      Rules:
      - Only extract what is explicitly stated or strongly implied.
      - For 1-5 scales: 5 is best (No pain, Great sleep), 1 is worst (Severe pain, Terrible sleep).
      - If a metric is not mentioned, return null.
      - Be precise with symptom names.
      - Episode Detection: Identify if these logs relate to a specific "Health Case" or "Episode" (e.g. Flu, Recovery from surgery, Migraine week). Suggest a 'new' episode if it feels like a distinct new event.`,
        },
        ...conversationHistory.map(msg => ({
            role: (msg.role === 'data' ? 'user' : msg.role),
            content: msg.content,
        })),
    ] as any;

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        console.error("SERVER: GOOGLE_GENERATIVE_AI_API_KEY is missing from environment variables.");
        throw new Error("API Key Configuration Error");
    }

    const { object } = await generateObject({
        model: google('gemini-2.5-flash'),
        schema: ExtractionSchema,
        messages,
    });

    return object;
}
