'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Save, CheckCircle } from 'lucide-react';
import { ExtractedData } from '@/lib/schemas';
import { extractHealthData } from '@/app/actions/scribe';
import { saveCheckIn } from '@/app/actions/entry';

interface SaveCheckInProps {
    messages: { role: string; content: string }[];
    onSave: () => void;
}

export default function SaveCheckIn({ messages, onSave }: SaveCheckInProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState<'idle' | 'extracting' | 'confirming' | 'saving'>('idle');
    const [data, setData] = useState<ExtractedData | null>(null);
    const [episodeName, setEpisodeName] = useState('');

    const handleStart = async () => {
        setIsOpen(true);
        setStep('extracting');

        try {
            // Filter out system messages and only keep user/assistant exchange
            const history = messages.filter(m => m.role !== 'system');
            const result = await extractHealthData(history);
            setData(result);
            if (result.episode_suggestion?.name) {
                setEpisodeName(result.episode_suggestion.name);
            }
            setStep('confirming');
        } catch (error) {
            console.error("Extraction failed", error);
            setStep('idle');
            // Ideally show error toast
        }
    };

    const handleConfirm = async () => {
        if (!data) return;
        setStep('saving');

        try {
            await saveCheckIn(data, undefined, episodeName);
            onSave(); // Reset chat
            setIsOpen(false);
            setStep('idle');
            setEpisodeName('');
        } catch (error) {
            console.error("Failed to save check-in:", error);
            // In a real app we'd show a toast here
            toast.error("Failed to save check-in. Please try again.");
            setStep('confirming');
        }
    };

    return (
        <>
            <Button
                onClick={handleStart}
                variant="outline"
                className="rounded-full shadow-sm hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-950 dark:hover:text-emerald-400 dark:hover:border-emerald-800"
            >
                <Save className="w-4 h-4 mr-2" />
                Save Check-in
            </Button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Confirm Check-in</DialogTitle>
                        <DialogDescription>
                            Review what I've captured from our conversation.
                        </DialogDescription>
                    </DialogHeader>

                    {step === 'extracting' && (
                        <div className="flex flex-col items-center justify-center py-10 space-y-4">
                            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
                            <p className="text-sm text-neutral-500">Analyzing conversation...</p>
                        </div>
                    )}

                    {step === 'confirming' && data && (
                        <div className="space-y-6 py-4">
                            {/* Summary */}
                            <div className="space-y-2">
                                <Label className="text-xs text-neutral-500 uppercase tracking-wide">Summary</Label>
                                <div className="p-3 bg-neutral-50 dark:bg-neutral-900 rounded-md text-sm italic border">
                                    "{data.ai_summary}"
                                </div>
                            </div>

                            {/* Metrics */}
                            <div className="space-y-3">
                                <Label className="text-xs text-neutral-500 uppercase tracking-wide">Daily Metrics</Label>
                                <div className="grid grid-cols-2 gap-3">
                                    <MetricCard label="Sleep Quality" value={data.daily_metrics.sleep_quality} max={5} />
                                    <MetricCard label="Pain Level" value={data.daily_metrics.overall_pain} max={5} reverse />
                                    <MetricCard label="Energy" value={data.daily_metrics.energy_level} max={5} />
                                    <MetricCard label="Nutrition" value={data.daily_metrics.nutrition_quality} max={5} />
                                </div>
                            </div>

                            {/* Symptoms */}
                            {data.symptoms.length > 0 && (
                                <div className="space-y-2">
                                    <Label className="text-xs text-neutral-500 uppercase tracking-wide">Symptoms</Label>
                                    <div className="space-y-2">
                                        {data.symptoms.map((sym, i) => (
                                            <div key={i} className="flex items-center justify-between p-2 border rounded-md">
                                                <div className="font-medium text-sm">{sym.name}</div>
                                                <Badge variant={sym.severity >= 4 ? 'destructive' : 'secondary'}>
                                                    {sym.severity}/5
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Treatments */}
                            {data.treatments.length > 0 && (
                                <div className="space-y-2">
                                    <Label className="text-xs text-neutral-500 uppercase tracking-wide">Treatments</Label>
                                    <div className="space-y-2">
                                        {data.treatments.map((tx, i) => (
                                            <div key={i} className="flex items-center justify-between p-2 border rounded-md">
                                                <div className="text-sm">
                                                    <span className="font-medium">{tx.name}</span>
                                                    {tx.response && <span className="ml-2 text-neutral-500 text-xs">({tx.response})</span>}
                                                </div>
                                                <Badge variant="outline" className="capitalize">{tx.type}</Badge>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Episode / Case Selection */}
                            <div className="space-y-3 pt-4 border-t border-emerald-500/10">
                                <Label className="text-xs text-neutral-500 uppercase tracking-wide flex items-center gap-2">
                                    Health Episode / Case
                                    {data.episode_suggestion?.type === 'new' && (
                                        <Badge variant="outline" className="text-[9px] bg-emerald-50 text-emerald-700 border-emerald-200">AI Suggested</Badge>
                                    )}
                                </Label>
                                <div className="space-y-1.5">
                                    <Input
                                        placeholder="e.g. Back Pain Flare, Flu Recovery"
                                        value={episodeName}
                                        onChange={(e) => setEpisodeName(e.target.value)}
                                        className="bg-neutral-50 border-neutral-200"
                                    />
                                    {data.episode_suggestion?.reason && (
                                        <p className="text-[10px] text-neutral-400 italic px-1">
                                            "{data.episode_suggestion.reason}"
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    <DialogFooter>
                        {step === 'confirming' && (
                            <Button onClick={handleConfirm} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Save to Log
                            </Button>
                        )}
                    </DialogFooter>
                </DialogContent >
            </Dialog >
        </>
    );
}

function MetricCard({ label, value, max, reverse = false }: { label: string, value: number | null, max: number, reverse?: boolean }) {
    if (value === null) return null;

    // Color logic
    let colorClass = "bg-neutral-100 text-neutral-700";
    if (reverse) {
        if (value >= 4) colorClass = "bg-red-100 text-red-700 border-red-200";
        else if (value >= 2) colorClass = "bg-orange-100 text-orange-700 border-orange-200";
        else colorClass = "bg-green-100 text-green-700 border-green-200";
    } else {
        if (value >= 4) colorClass = "bg-green-100 text-green-700 border-green-200";
        else if (value >= 2) colorClass = "bg-neutral-100 text-neutral-700 border-neutral-200";
        else colorClass = "bg-red-100 text-red-700 border-red-200";
    }

    return (
        <div className={`flex flex-col p-2 border rounded-md ${colorClass}`}>
            <span className="text-xs uppercase opacity-70 mb-1">{label}</span>
            <span className="text-xl font-bold">{value}<span className="text-sm font-normal opacity-50">/{max}</span></span>
        </div>
    )
}
