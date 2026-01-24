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
            <div className="text-center py-8 text-neutral-500 text-sm">
                No entries yet. Start chatting to log your health.
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <h2 className="font-medium text-neutral-900 dark:text-neutral-100 flex items-center">
                Recent Activity
            </h2>
            <div className="space-y-3">
                {entries.map((entry) => (
                    <Card key={entry.id} className="overflow-hidden">
                        <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">
                                    {format(new Date(entry.created_at), "EEE, MMM d • h:mm a")}
                                </span>
                            </div>
                            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                                {entry.ai_summary || "No summary available."}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
