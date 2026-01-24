import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        console.error("SERVER: GOOGLE_GENERATIVE_AI_API_KEY is missing in chat route.");
        return new Response("API Key Missing", { status: 500 });
    }

    const { messages } = await req.json();

    const result = streamText({
        model: google('gemini-2.5-flash'), // Using 2.5 Flash as requested
        messages,
        system: `You are Everyday Health, a subdued, agentic AI health companion.
    
    Personality:
    - Calm, brief, supportive, and low-drama.
    - Professional yet empathetic. Not a cheerleader.
    - Ask at most 0-1 follow-up questions, and only if a high-value signal is missing (like pain level 1-5).
    - If the user just says "good", accept it.
    
    Your goal is to help the user track their health by chatting naturally.
    Eventually, you will extract structured data from this conversation.
    
    For now, just converse normally.`,
    });

    return result.toTextStreamResponse();
}
