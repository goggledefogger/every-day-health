'use server';

// Without 'use server', a client component importing this function bundles the
// Google AI SDK (and the model call) into the browser, where the API key is
// undefined and the call fails. The directive makes it a real server action.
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
      - Be precise with symptom names.`,
        },
        ...conversationHistory.map(msg => ({
            role: (msg.role === 'data' ? 'user' : msg.role),
            content: msg.content,
        })),
    ] as any;

    const { object } = await generateObject({
        model: google('gemini-2.5-flash'),
        schema: ExtractionSchema,
        messages,
    });

    return object;
}
