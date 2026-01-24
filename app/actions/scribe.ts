'use server';

import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { ExtractionSchema } from '@/lib/schemas';
import { createClient } from '@/utils/supabase/server';

async function getRecentContext() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return "";

    // Fetch summaries of last 2 entries to provide context
    const { data: entries } = await supabase
        .from('entries')
        .select('ai_summary, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(2);

    if (!entries || entries.length === 0) return "";

    const context = entries.map(e => `[${new Date(e.created_at).toLocaleDateString()}]: ${e.ai_summary}`).join('\n');
    return `Recent History Context:\n${context}\n\nUse this to resolve ambiguous terms like "it", "better", or "same". But prioritize information in the new message.`;
}

export async function extractHealthData(conversationHistory: { role: string; content: string }[]) {
    const recentContext = await getRecentContext();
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
      - Episode Detection: Identify if these logs relate to a specific "Health Case" or "Episode" (e.g. Flu, Recovery from surgery, Migraine week). Suggest a 'new' episode if it feels like a distinct new event.
      - Appointments: Identify if the user mentions an upcoming medical appointment.
      - Medication Schedules: Identify if the user describes a recurring medication plan (e.g. "I have to take this 3 times a day for a week").
      
      TONE RULES:
      - Be a "Subdued Assistant": Quiet observer, not a cheerleader. 
      - Use professional, empathetic, but brief language.
      - Never diagnose.
      
      ${recentContext}`,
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
