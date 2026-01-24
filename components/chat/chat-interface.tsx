'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Activity } from 'lucide-react';

import SaveCheckIn from './save-checkin-dialog';
import VoiceInput from './voice-input';
import { signOut } from '@/app/actions/auth';
import { LogOut } from 'lucide-react';
import { checkKeywords, type SafetySignal } from '@/lib/safety-utils';
import SafetyTriage from './safety-triage';

export default function ChatInterface() {
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState('');
    const [status, setStatus] = useState<'ready' | 'submitted' | 'streaming' | 'error'>('ready');
    const [safetySignal, setSafetySignal] = useState<SafetySignal | null>(null);

    const handleInputChange = (e: any) => setInput(e.target.value);

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        if (!input.trim()) return;

        // Perform Safety Check
        const signal = checkKeywords(input);
        if (signal.level === 'high') {
            setSafetySignal(signal);
            // We don't return early because we still want to log the user's message 
            // but the UI will pivot to the Triage mode.
        }

        const userMessage = { id: Date.now().toString(), role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setStatus('submitted');

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: [...messages, userMessage] }),
            });

            if (!response.body) throw new Error('No response body');

            setStatus('streaming');
            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            let assistantMessage = { id: (Date.now() + 1).toString(), role: 'assistant', content: '' };
            setMessages(prev => [...prev, assistantMessage]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const text = decoder.decode(value, { stream: true });
                assistantMessage.content += text;

                // Update the last message
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { ...assistantMessage };
                    return newMessages;
                });
            }
            setStatus('ready');
        } catch (error) {
            console.error(error);
            setStatus('error');
            toast.error("Failed to send message. Please try again.");
        }
    };

    const handleSaveComplete = () => {
        setMessages([]); // Clear chat after save
    };

    return (
        <div className="flex flex-col h-screen max-w-md mx-auto bg-neutral-50 dark:bg-neutral-950">
            {/* Header */}
            <header className="flex items-center justify-between p-4 border-b bg-white dark:bg-neutral-900 z-10">
                <div className="flex items-center">
                    <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mr-3">
                        <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                        <h1 className="font-semibold text-neutral-900 dark:text-neutral-100">Everyday Health</h1>
                        <Link href="/dashboard" className="text-xs text-neutral-500 hover:text-emerald-600 hover:underline">
                            View Dashboard &rarr;
                        </Link>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {messages.length > 1 && (
                        <div className="animate-in fade-in zoom-in duration-300">
                            <SaveCheckIn messages={messages} onSave={handleSaveComplete} />
                        </div>
                    )}
                    <form action={signOut}>
                        <Button variant="ghost" size="icon" className="rounded-full text-neutral-500 hover:text-red-600" title="Sign Out">
                            <LogOut className="w-4 h-4" />
                        </Button>
                    </form>
                </div>
            </header>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
                <div className="space-y-4 pb-4">
                    {messages.length === 0 && (
                        <div className="py-10 text-center text-neutral-500">
                            <p>Tell me anything about your day.</p>
                            <p className="text-xs mt-2 text-neutral-400">Sleep, pain, energy, or symptoms.</p>
                        </div>
                    )}

                    {messages.map((m: any) => (
                        <div
                            key={m.id}
                            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${m.role === 'user'
                                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 rounded-br-none'
                                    : 'bg-white border shadow-sm text-neutral-800 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-200 rounded-bl-none'
                                    }`}
                            >
                                {m.content}
                            </div>
                        </div>
                    ))}

                    {status === 'submitted' || status === 'streaming' ? (
                        <div className="flex justify-start">
                            <div className="bg-white border shadow-sm px-4 py-2 rounded-2xl rounded-bl-none text-sm text-neutral-400 italic">
                                ...
                            </div>
                        </div>
                    ) : null}

                    {safetySignal && (
                        <div className="pt-4 px-2">
                            <SafetyTriage category={safetySignal.category} />
                        </div>
                    )}
                </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-neutral-900 border-t">
                {safetySignal ? (
                    <div className="text-center py-2">
                        <Button variant="link" className="text-neutral-500 text-xs" onClick={() => window.location.reload()}>
                            Clear and return to normal chat
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex gap-2" aria-label="chat-form">
                        <VoiceInput onTranscript={(text: string) => setInput(prev => prev + (prev && !prev.endsWith(' ') ? ' ' : '') + text)} />
                        <Input
                            value={input}
                            onChange={handleInputChange}
                            placeholder="How are you feeling?"
                            className="rounded-full bg-neutral-100 border-transparent focus:bg-white focus:border-neutral-300 transition-all"
                        />
                        <Button
                            type="submit"
                            size="icon"
                            className="rounded-full shrink-0 bg-neutral-900 hover:bg-neutral-800"
                            disabled={status === 'submitted' || status === 'streaming' || !input?.trim()}
                            aria-label="Send message"
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </form>
                )}
            </div>
        </div>
    );
}
