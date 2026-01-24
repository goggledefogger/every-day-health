import { getDashboardData } from "@/app/actions/dashboard";
import HealthTrendsChart from "@/components/dashboard/health-trends-chart";
import RecentEntries from "@/components/dashboard/recent-entries";
import StatCards from "@/components/dashboard/stat-cards";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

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
        <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950 max-w-md mx-auto border-x">
            <header className="px-6 py-4 border-b bg-white dark:bg-neutral-900 sticky top-0 z-10 flex items-center">
                <Link href="/" className="mr-4 p-2 -ml-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-xl font-semibold">Health Dashboard</h1>
                    <p className="text-sm text-neutral-500">Last 7 Days</p>
                </div>
            </header>

            <main className="flex-1 p-6 space-y-6 overflow-y-auto">
                <StatCards averages={data.averages} />
                <HealthTrendsChart data={data.metrics} />
                <RecentEntries entries={data.recentEntries} />
            </main>
        </div>
    )
}
