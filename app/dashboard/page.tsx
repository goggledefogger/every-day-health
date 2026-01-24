import { Button } from "@/components/ui/button"

export default async function DashboardPage() {
    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950">
            <header className="px-6 py-4 border-b bg-white dark:bg-neutral-900">
                <h1 className="text-xl font-semibold">Health Dashboard</h1>
                <p className="text-sm text-neutral-500">Your trends over the last 7 days</p>
            </header>

            <main className="flex-1 p-6 space-y-6">
                {/* Stat Cards Placeholder */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-white rounded-xl shadow-sm border p-4">Loading stats...</div>
                    <div className="h-24 bg-white rounded-xl shadow-sm border p-4">Loading stats...</div>
                </div>

                {/* Charts Placeholder */}
                <div className="h-64 bg-white rounded-xl shadow-sm border p-4 flex items-center justify-center text-neutral-400">
                    Chart Loading...
                </div>

                {/* Timeline Placeholder */}
                <div className="space-y-4">
                    <h2 className="font-medium text-neutral-900">Recent Activity</h2>
                    <div className="h-16 bg-white rounded-lg border shadow-sm"></div>
                    <div className="h-16 bg-white rounded-lg border shadow-sm"></div>
                </div>
            </main>
        </div>
    )
}
