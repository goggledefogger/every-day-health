import { getDashboardData } from "@/app/actions/dashboard";
import HealthTrendsChart from "@/components/dashboard/health-trends-chart";
import RecentEntries from "@/components/dashboard/recent-entries";
import StatCards from "@/components/dashboard/stat-cards";
import Link from "next/link";
import { ArrowLeft, Activity, FileText } from "lucide-react";
import ClinicianReportDialog from "@/components/dashboard/clinician-report-dialog";
import { Button } from "@/components/ui/button";
import MedicationPlannerCard from "@/components/dashboard/medication-planner-card";
import AppointmentPrepCard from "@/components/dashboard/appointment-prep-card";

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
    const data = await getDashboardData().catch(err => {
        console.error("Dashboard data fetch error:", err);
        return null;
    });

    if (!data) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
                <h1 className="text-xl font-bold text-red-600 mb-2">Error Loading Dashboard</h1>
                <p className="text-neutral-600 mb-4">We couldn't load your health data. Please try again later.</p>
                <Link href="/" className="text-emerald-600 hover:underline">Return Home</Link>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen sub-gradient dark:sub-gradient-dark max-w-md mx-auto border-x shadow-2xl ring-1 ring-black/5 dark:ring-white/5 transition-all duration-500">
            <header className="px-6 py-4 border-b glass dark:glass-dark sticky top-0 z-20 backdrop-blur-md flex items-center justify-between transition-all">
                <div className="flex items-center">
                    <Link href="/" className="mr-4 p-2 -ml-2 rounded-2xl hover:bg-emerald-500/10 dark:hover:bg-emerald-400/10 text-emerald-600 dark:text-emerald-400 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight" data-testid="dashboard-title">Health Dashboard</h1>
                        <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-500">Analytics • Last 7 Days</p>
                    </div>
                </div>
                <ClinicianReportDialog data={data} />
            </header>

            <main className="flex-1 p-6 space-y-8 overflow-y-auto pb-12">
                {/* Insights Highlight */}
                {data.insights && (
                    <div className="space-y-3">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-neutral-400 px-1">
                            Weekly Highlights
                        </h2>
                        <div className="glass dark:glass-dark p-4 rounded-3xl border-emerald-500/10 flex items-center justify-between shadow-sm border border-white/20">
                            <div className="flex gap-4">
                                <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                                    <Activity className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                                        {data.insights.sleepDelta >= 0 ? 'Sleep Quality Improving' : 'Sleep Quality Decreasing'}
                                    </p>
                                    <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                                        {Math.abs(data.insights.sleepDelta)}pts change since last week
                                    </p>
                                </div>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${data.insights.sleepDelta >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                {data.insights.sleepDelta >= 0 ? 'Trend ↑' : 'Trend ↓'}
                            </div>
                        </div>
                    </div>
                )}

                <StatCards averages={data.averages} />
                <MedicationPlannerCard schedules={data.medicationSchedules} />
                <AppointmentPrepCard appointments={data.appointments} />
                <HealthTrendsChart data={data.metrics} />
                <RecentEntries entries={data.recentEntries} />
            </main>
        </div>
    )
}
