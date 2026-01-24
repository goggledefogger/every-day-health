'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pill, CheckCircle2, Clock } from 'lucide-react';

interface MedicationSchedule {
    id: string;
    medication_name: string;
    frequency: string;
    dosage: string | null;
    is_active: boolean;
}

interface MedicationPlannerCardProps {
    schedules: MedicationSchedule[];
}

export default function MedicationPlannerCard({ schedules }: MedicationPlannerCardProps) {
    if (schedules.length === 0) return null;

    return (
        <Card className="glass dark:glass-dark border-neutral-500/10 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2">
                    <Pill className="w-3 h-3" />
                    Medication Planner
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {schedules.map((med) => (
                        <div key={med.id} className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50/50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-800">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-sm font-bold tracking-tight">{med.medication_name}</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-medium text-neutral-500 flex items-center gap-1">
                                        <Clock className="w-2.5 h-2.5" />
                                        {med.frequency}
                                    </span>
                                    {med.dosage && (
                                        <Badge variant="secondary" className="text-[9px] py-0 px-1.5 h-4 bg-emerald-50 text-emerald-700 border-emerald-100">
                                            {med.dosage}
                                        </Badge>
                                    )}
                                </div>
                            </div>
                            <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-full p-1 border-none shadow-sm shadow-emerald-500/20">
                                <CheckCircle2 className="w-4 h-4" />
                            </Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
