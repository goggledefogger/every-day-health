import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

interface RecentEntriesProps {
    entries: {
        id: string;
        created_at: string;
        ai_summary: string | null;
    }[];
}

export default function RecentEntries({ entries }: RecentEntriesProps) {
    if (!entries || entries.length === 0) {
        return (
            <div className="text-center py-12 glass dark:glass-dark rounded-3xl border-dashed border-2 border-emerald-500/20 text-neutral-500 text-sm">
                No logs recorded yet. Start a check-in to see your history.
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-400">
                    Scribe History
                </h2>
                <div className="h-px flex-1 bg-neutral-500/10 ml-4"></div>
            </div>

            <div className="space-y-4 relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-emerald-500/10 dark:bg-emerald-400/5 -z-10"></div>

                {entries.map((entry, idx) => (
                    <Card key={entry.id} className="glass dark:glass-dark rounded-2xl overflow-hidden border-none shadow-sm hover:shadow-md transition-all group active:scale-[0.98]" data-testid="recent-entry-item">
                        <CardContent className="p-4 relative">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500/20 group-hover:bg-emerald-500/50 transition-all"></div>
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-bold text-emerald-600/70 dark:text-emerald-400/70 uppercase tracking-widest">
                                    {format(new Date(entry.created_at), "EEEE • MMM d")}
                                </span>
                                <span className="text-[10px] font-medium text-neutral-400">
                                    {format(new Date(entry.created_at), "h:mm a")}
                                </span>
                            </div>
                            <p className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed font-medium">
                                {entry.ai_summary || "No automated summary available."}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
