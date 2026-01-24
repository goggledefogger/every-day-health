'use server';

import { createClient } from '@/utils/supabase/server';
import { getDashboardData } from './dashboard';
import { format } from 'date-fns';

export async function generateClinicianReport() {
    const data = await getDashboardData(7);

    // Aggregate data into a summary
    const summary = {
        generatedAt: new Date().toISOString(),
        averages: data.averages,
        insights: data.insights,
        entries: data.recentEntries.map(e => ({
            date: format(new Date(e.created_at), 'MMM d'),
            summary: e.ai_summary
        })),
        // Significant symptoms (severity >= 4)
        highlights: [] as string[]
    };

    // Note: We'd need to fetch raw symptoms for a truly detailed report, 
    // but for MVP we use the ai_summaries and deltas.

    return summary;
}
