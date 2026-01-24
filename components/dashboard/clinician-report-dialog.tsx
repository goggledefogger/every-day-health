'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Copy, Printer, CheckCircle2 } from 'lucide-react';
import { DashboardData } from '@/app/actions/dashboard';
import { format } from 'date-fns';
import { toast } from 'sonner';

interface ClinicianReportDialogProps {
    data: DashboardData;
    trigger?: React.ReactNode;
}

export default function ClinicianReportDialog({ data, trigger }: ClinicianReportDialogProps) {
    const [isOpen, setIsOpen] = useState(false);

    const copyToClipboard = () => {
        const text = `HEALTH SUMMARY REPORT (Last 7 Days)
Generated: ${format(new Date(), 'PPpp')}

WEEKLY AVERAGES:
- Sleep Quality: ${data.averages.sleep}/5
- Energy Level: ${data.averages.energy}/5
- Pain Level: ${data.averages.pain}/5 (5 is no pain)

SIGNIFICANT SYMPTOMS:
${data.symptoms.length > 0 ? data.symptoms.filter(s => s.severity >= 3).map(s => `- ${s.name} (${s.severity}/5) on ${format(new Date(s.created_at), 'MMM d')}`).join('\n') : "None reported"}

ACTIVE MEDICATIONS & SCHEDULES:
${data.medicationSchedules.length > 0 ? data.medicationSchedules.map(m => `- ${m.medication_name}: ${m.frequency || 'As needed'} (${m.dosage || 'N/A'})`).join('\n') : "None active"}

UPCOMING APPOINTMENTS & PREP:
${data.appointments.length > 0 ? data.appointments.map(a => `- ${a.type} on ${format(new Date(a.date), 'MMM d')} (Prep: ${a.prep_instructions?.join(', ') || 'N/A'})`).join('\n') : "None scheduled"}

TREATMENTS LOGGED:
${data.treatments.length > 0 ? data.treatments.map(t => `- ${t.name} (${t.type}) logged on ${format(new Date(t.created_at), 'MMM d')}`).join('\n') : "None reported"}

RECENT SUMMARIES:
${data.recentEntries.slice(0, 3).map(e => `- ${format(new Date(e.created_at), 'MMM d')}: ${e.ai_summary}`).join('\n')}
`;
        navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard");
    };

    return (
        <>
            <div onClick={() => setIsOpen(true)}>
                {trigger || (
                    <Button variant="outline" size="sm" className="rounded-full shadow-sm text-[10px] font-black uppercase tracking-widest text-emerald-700 border-emerald-500/10 bg-white/50">
                        <FileText className="w-3 h-3 mr-1.5" />
                        Export to Clinician
                    </Button>
                )}
            </div>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="max-w-md max-h-[85vh] flex flex-col p-0 overflow-hidden">
                    <DialogHeader className="p-6 pb-2">
                        <DialogTitle className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-emerald-600" />
                            Medical Summary
                        </DialogTitle>
                        <DialogDescription>
                            Aggregated view for clinical review (Last 7 Days)
                        </DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-1 p-6 pt-2">
                        <div className="space-y-6">
                            {/* Averages Section */}
                            <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border space-y-3">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Baseline Metrics</p>
                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <p className="text-xs text-neutral-500">Sleep</p>
                                        <p className="text-lg font-bold">{data.averages.sleep}<span className="text-[10px] opacity-40">/5</span></p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-neutral-500">Vitality</p>
                                        <p className="text-lg font-bold">{data.averages.energy}<span className="text-[10px] opacity-40">/5</span></p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-neutral-500">Pain</p>
                                        <p className="text-lg font-bold">{data.averages.pain}<span className="text-[10px] opacity-40">/5</span></p>
                                    </div>
                                </div>
                            </div>

                            {/* Symptoms Highlight */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Symptom Severity ({">=3"})</p>
                                {data.symptoms.filter(s => s.severity >= 3).length > 0 ? (
                                    <div className="space-y-2">
                                        {data.symptoms.filter(s => s.severity >= 3).map((sym, i) => (
                                            <div key={i} className="flex justify-between items-center p-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-semibold">{sym.name}</span>
                                                    <span className="text-[10px] text-neutral-400">{format(new Date(sym.created_at), 'MMM d, h:mm a')}</span>
                                                </div>
                                                <Badge variant={sym.severity >= 4 ? 'destructive' : 'secondary'} className="text-[10px]">
                                                    {sym.severity}/5
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-neutral-400 italic">No significant symptoms reported.</p>
                                )}
                            </div>

                            {/* Treatments */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Treatments & Meds</p>
                                <div className="space-y-2">
                                    {data.treatments.slice(0, 5).map((t, i) => (
                                        <div key={i} className="text-xs flex justify-between items-center p-1.5 bg-neutral-50/50 dark:bg-neutral-900/50 rounded-lg">
                                            <span className="font-medium">{t.name}</span>
                                            <span className="text-[10px] text-neutral-400">{format(new Date(t.created_at), 'MMM d')}</span>
                                        </div>
                                    ))}
                                    {data.medicationSchedules.map((m, i) => (
                                        <div key={`med-${i}`} className="text-xs flex justify-between items-center p-1.5 bg-emerald-50/20 dark:bg-emerald-900/10 border border-emerald-500/10 rounded-lg">
                                            <div className="flex flex-col">
                                                <span className="font-bold">{m.medication_name}</span>
                                                <span className="text-[9px] opacity-70">{m.frequency}</span>
                                            </div>
                                            <Badge variant="outline" className="text-[8px] h-4">Schedule</Badge>
                                        </div>
                                    ))}
                                    {data.treatments.length === 0 && data.medicationSchedules.length === 0 && <p className="text-xs text-neutral-400 italic">No treatments logged.</p>}
                                </div>
                            </div>

                            {/* Appointments */}
                            {data.appointments.length > 0 && (
                                <div className="space-y-3">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Upcoming Appointments</p>
                                    <div className="space-y-2">
                                        {data.appointments.map((appt, i) => (
                                            <div key={i} className="p-3 bg-amber-50/20 border border-amber-500/10 rounded-2xl">
                                                <div className="flex justify-between items-start mb-1">
                                                    <span className="text-xs font-bold">{appt.type}</span>
                                                    <span className="text-[9px] text-neutral-400">{format(new Date(appt.date), 'MMM d, h:mm a')}</span>
                                                </div>
                                                {appt.prep_instructions?.length > 0 && (
                                                    <div className="mt-1 space-y-0.5">
                                                        {appt.prep_instructions.map((step: string, idx: number) => (
                                                            <div key={idx} className="text-[9px] flex items-center gap-1 opacity-70">
                                                                <div className="w-0.5 h-0.5 rounded-full bg-neutral-400" />
                                                                {step}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>

                    <DialogFooter className="p-4 border-t gap-2 sm:gap-0 bg-neutral-50/50 dark:bg-neutral-900/50">
                        <Button variant="ghost" size="sm" onClick={() => window.print()} className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">
                            <Printer className="w-3 h-3 mr-2" />
                            Print
                        </Button>
                        <Button onClick={copyToClipboard} size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-[10px] font-black uppercase tracking-widest px-6 shadow-lg shadow-emerald-500/20">
                            <Copy className="w-3 h-3 mr-2" />
                            Copy Report
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
