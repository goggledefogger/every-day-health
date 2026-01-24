import { Card, CardContent } from "@/components/ui/card";
import { Moon, Zap, Activity } from "lucide-react";

interface StatCardsProps {
    averages: {
        sleep: number;
        pain: number;
        energy: number;
    };
}

export default function StatCards({ averages }: StatCardsProps) {
    return (
        <div className="grid grid-cols-2 gap-4">
            {/* Sleep Card */}
            <Card className="bg-blue-50/50 border-blue-100 dark:bg-blue-950/20 dark:border-blue-900">
                <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
                    <div className="flex items-center text-blue-600 dark:text-blue-400">
                        <Moon className="w-4 h-4 mr-2" />
                        <span className="text-xs font-medium uppercase tracking-wider">Sleep</span>
                    </div>
                    <div>
                        <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{averages.sleep}</span>
                        <span className="text-sm text-neutral-500 ml-1">/5</span>
                    </div>
                </CardContent>
            </Card>

            {/* Pain Card - Inverted colors for semantic meaning (High pain = Red) */}
            <Card className="bg-red-50/50 border-red-100 dark:bg-red-950/20 dark:border-red-900">
                <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
                    <div className="flex items-center text-red-600 dark:text-red-400">
                        <Activity className="w-4 h-4 mr-2" />
                        <span className="text-xs font-medium uppercase tracking-wider">Pain</span>
                    </div>
                    <div>
                        <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{averages.pain}</span>
                        <span className="text-sm text-neutral-500 ml-1">/5</span>
                    </div>
                </CardContent>
            </Card>

            {/* Energy Card (Optional or full width if needed, but grid-cols-2 fits well) */}
            {/* Note: If we had a 3rd card we might need grid-cols-3 or a different layout. 
           For MVP, sticking to 2 main stats or adding a 3rd. Let's add Energy. */}
            <Card className="bg-amber-50/50 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900 col-span-2">
                <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center text-amber-600 dark:text-amber-400">
                        <Zap className="w-4 h-4 mr-2" />
                        <span className="text-xs font-medium uppercase tracking-wider">Avg Energy</span>
                    </div>
                    <div>
                        <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{averages.energy}</span>
                        <span className="text-sm text-neutral-500 ml-1">/5</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
