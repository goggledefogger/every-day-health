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
            <Card className="glass dark:glass-dark border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300 group" data-testid="stat-card-sleep">
                <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
                    <div className="flex items-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform duration-300 origin-left">
                        <Moon className="w-4 h-4 mr-2" />
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Sleep</span>
                    </div>
                    <div>
                        <span className="text-3xl font-black text-neutral-900 dark:text-neutral-50 tracking-tight" data-testid="stat-value-sleep">{averages.sleep}</span>
                        <span className="text-xs text-neutral-400 ml-1 font-bold">/ 5</span>
                    </div>
                </CardContent>
            </Card>

            {/* Pain Card */}
            <Card className="glass dark:glass-dark border-red-500/10 hover:border-red-500/30 transition-all duration-300 group" data-testid="stat-card-pain">
                <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
                    <div className="flex items-center text-red-600 dark:text-red-400 group-hover:scale-105 transition-transform duration-300 origin-left">
                        <Activity className="w-4 h-4 mr-2" />
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Pain</span>
                    </div>
                    <div>
                        <span className="text-3xl font-black text-neutral-900 dark:text-neutral-50 tracking-tight" data-testid="stat-value-pain">{averages.pain}</span>
                        <span className="text-xs text-neutral-400 ml-1 font-bold">/ 5</span>
                    </div>
                </CardContent>
            </Card>

            {/* Energy Card */}
            <Card className="glass dark:glass-dark col-span-2 border-emerald-500/10 hover:border-emerald-500/30 transition-all duration-300 group" data-testid="stat-card-energy">
                <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center text-emerald-700 dark:text-emerald-300 group-hover:scale-105 transition-transform duration-300 origin-left">
                        <div className="p-2 bg-emerald-500/10 rounded-xl mr-3">
                            <Zap className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Avg Vitality</span>
                    </div>
                    <div>
                        <span className="text-3xl font-black text-neutral-900 dark:text-neutral-50 tracking-tight" data-testid="stat-value-energy">{averages.energy}</span>
                        <span className="text-xs text-neutral-400 ml-1 font-bold">/ 5</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
