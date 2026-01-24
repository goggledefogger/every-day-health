'use client';

import { Mic, MicOff } from 'lucide-react';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

export default function VoiceInput({ onTranscript }: { onTranscript: (text: string) => void }) {
    const { isListening, transcript, startListening, stopListening, resetTranscript, isSupported } = useSpeechRecognition();

    // Effect to sync transcript to parent and clear usage
    useEffect(() => {
        if (transcript) {
            onTranscript(transcript);
            resetTranscript();
        }
    }, [transcript, onTranscript, resetTranscript]);

    if (!isSupported) return null;

    return (
        <Button
            type="button"
            size="icon"
            variant={isListening ? "destructive" : "secondary"}
            className={`rounded-full shrink-0 transition-all ${isListening ? 'animate-pulse' : ''}`}
            onClick={isListening ? stopListening : startListening}
            title={isListening ? "Stop listening" : "Start voice input"}
        >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </Button>
    );
}
