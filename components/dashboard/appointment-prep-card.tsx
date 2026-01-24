'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ClipboardList, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

interface Appointment {
    id: string;
    type: string;
    date: string;
    prep_instructions: string[];
    notes: string | null;
}

interface AppointmentPrepCardProps {
    appointments: Appointment[];
}

export default function AppointmentPrepCard({ appointments }: AppointmentPrepCardProps) {
    if (appointments.length === 0) return null;

    return (
        <Card className="glass dark:glass-dark border-neutral-500/10 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-[10px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    Upcoming Appointments
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {appointments.map((appt) => (
                        <div key={appt.id} className="group cursor-pointer">
                            <div className="flex items-start justify-between mb-2">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-neutral-800 dark:text-neutral-200">{appt.type}</span>
                                    <span className="text-[10px] font-semibold text-neutral-500">
                                        {format(new Date(appt.date), 'EEEE, MMM do • h:mm a')}
                                    </span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-neutral-600 transition-colors" />
                            </div>

                            {appt.prep_instructions && appt.prep_instructions.length > 0 && (
                                <div className="mt-3 p-3 rounded-2xl bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100/50 dark:border-amber-950/50">
                                    <p className="text-[9px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                                        <ClipboardList className="w-3 h-3" />
                                        Preparation Checklist
                                    </p>
                                    <ul className="space-y-1.5">
                                        {appt.prep_instructions.map((step, idx) => (
                                            <li key={idx} className="text-[11px] text-neutral-600 dark:text-neutral-400 flex items-start gap-2">
                                                <div className="w-1 h-1 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                                                {step}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
