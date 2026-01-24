'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { AlertCircle, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SafetyTriageProps {
    category?: 'cardiac' | 'respiratory' | 'neurological' | 'crisis' | 'other';
}

export default function SafetyTriage({ category }: SafetyTriageProps) {
    const isCrisis = category === 'crisis';

    return (
        <Card className="border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CardHeader className="pb-2">
                <CardTitle className="text-red-700 dark:text-red-400 flex items-center gap-2 text-lg">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    {isCrisis ? "Crisis Support Detected" : "Urgent Health Support"}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pb-2">
                <p className="text-sm text-red-800 dark:text-red-300 font-medium leading-relaxed">
                    {isCrisis
                        ? "It sounds like you're going through a very difficult time. You are not alone, and there is support available right now."
                        : "You've mentioned symptoms that may require immediate medical evaluation."}
                </p>
                <div className="bg-white/50 dark:bg-black/20 p-3 rounded-lg border border-red-100 dark:border-red-900/50">
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 uppercase tracking-widest font-bold mb-2">Recommended Action</p>
                    <p className="text-sm text-neutral-900 dark:text-neutral-100">
                        {isCrisis
                            ? "Please contact a crisis hotline immediately. They are free, confidential, and available 24/7."
                            : "If you are experiencing a medical emergency, please call 911 (or local emergency services) or go to the nearest emergency room."}
                    </p>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 pt-2">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold h-12" onClick={() => window.open('tel:911')}>
                    <Phone className="w-4 h-4 mr-2" />
                    {isCrisis ? "Call 988 (Crisis Line)" : "Call 911 Now"}
                </Button>
                <div className="grid grid-cols-2 gap-2 w-full">
                    <Button variant="outline" className="text-xs h-10 border-red-200 hover:bg-red-100" onClick={() => window.open(isCrisis ? 'https://988lifeline.org/' : 'https://www.google.com/maps/search/emergency+room+near+me')}>
                        <ExternalLink className="w-3 h-3 mr-2" />
                        Find Help
                    </Button>
                    <Button variant="ghost" className="text-xs h-10 text-neutral-500 hover:text-neutral-700" onClick={() => window.location.reload()}>
                        Reset Chat
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}
