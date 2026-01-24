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
        <div className="flex flex-col h-screen max-w-md mx-auto sub-gradient dark:sub-gradient-dark shadow-2xl ring-1 ring-black/5 dark:ring-white/5 transition-all duration-500">
            {/* Header */}
            <header className="flex items-center justify-between p-4 border-b gap-3 glass dark:glass-dark sticky top-0 z-20 backdrop-blur-md">
                <div className="flex items-center">
                    <div className="p-2.5 bg-emerald-500/10 dark:bg-emerald-400/10 rounded-2xl mr-3 shadow-inner ring-1 ring-emerald-500/20">
                        <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
                    </div>
                    <div>
                        <h1 className="font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">Everyday Health</h1>
                        <Link href="/dashboard" className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 hover:underline transition-colors flex items-center gap-1">
                            Insights <span className="text-[14px]">&rarr;</span>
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
                            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                        >
                            <div
                                className={`max-w-[85%] rounded-3xl px-5 py-3 text-[14px] leading-relaxed shadow-sm ring-1 ${m.role === 'user'
                                    ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 rounded-br-none ring-black/5'
                                    : 'bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-transparent text-neutral-800 dark:text-neutral-200 rounded-bl-none ring-black/5 dark:ring-white/10'
                                    }`}
                            >
                                {m.content}
                            </div>
                        </div>
                    ))}

                    {status === 'submitted' || status === 'streaming' ? (
                        <div className="flex justify-start animate-pulse">
                            <div className="bg-white/50 border-none shadow-none px-4 py-2 rounded-2xl rounded-bl-none text-sm text-neutral-400">
                                <div className="flex gap-1.5 pt-1">
                                    <div className="w-1.5 h-1.5 bg-neutral-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                    <div className="w-1.5 h-1.5 bg-neutral-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                    <div className="w-1.5 h-1.5 bg-neutral-300 rounded-full animate-bounce"></div>
                                </div>
                            </div>
                        </div>
                    ) : null}

                    {safetySignal && (
                        <div className="pt-4 px-1">
                            <SafetyTriage category={safetySignal.category} />
                        </div>
                    )}
                </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 glass dark:glass-dark border-t backdrop-blur-xl">
                {safetySignal ? (
                    <div className="text-center py-2">
                        <Button variant="link" className="text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider" onClick={() => window.location.reload()}>
                            Clear and return to normal chat
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex gap-2 items-center" aria-label="chat-form">
                        <VoiceInput onTranscript={(text: string) => setInput(prev => prev + (prev && !prev.endsWith(' ') ? ' ' : '') + text)} />
                        <Input
                            value={input}
                            onChange={handleInputChange}
                            placeholder="How are you feeling?"
                            className="rounded-2xl bg-neutral-100/50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all h-11"
                        />
                        <Button
                            type="submit"
                            size="icon"
                            className="rounded-2xl shrink-0 bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 w-11 h-11 transition-all hover:scale-105 active:scale-95"
                            disabled={status === 'submitted' || status === 'streaming' || !input?.trim()}
                            aria-label="Send message"
                        >
                            <Send className="w-4 h-4 text-white" />
                        </Button>
                    </form>
                )}
            </div>
        </div>
    );
}
