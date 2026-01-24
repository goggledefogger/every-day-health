import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { ExtractionSchema } from '@/lib/schemas';

export async function extractHealthData(conversationHistory: { role: string; content: string }[]) {
    const { object } = await generateObject({
        model: google('gemini-2.5-flash'),
        schema: ExtractionSchema,
        messages: [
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
            ...conversationHistory,
        ],
    });

    return object;
}
