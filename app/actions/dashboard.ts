'use server';

import { createClient } from '@/utils/supabase/server';
import { addDays, format, subDays } from 'date-fns';

export interface DashboardData {
    metrics: {
        date: string;
        sleep_quality: number | null;
        energy_level: number | null;
        overall_pain: number | null;
    }[];
    recentEntries: {
        id: string;
        created_at: string;
        ai_summary: string | null;
    }[];
    averages: {
        sleep: number;
        pain: number;
        energy: number;
    };
}

export async function getDashboardData(days = 7): Promise<DashboardData> {
    const supabase = await createClient();
    console.log("SERVER: getDashboardData starting. GOOGLE_KEY exists:", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    const startDate = subDays(new Date(), days).toISOString();

    // 1. Fetch Metrics for Charts
    // We select specific fields. 
    const { data: metricsData, error: metricsError } = await supabase
        .from('daily_metrics')
        .select('date, sleep_quality, energy_level, overall_pain')
        .eq('user_id', user.id)
        .gte('date', startDate)
        .order('date', { ascending: true });

    if (metricsError) {
        console.error('SERVER: Daily Metrics Fetch Error:', metricsError.message || metricsError);
        console.error('SERVER: Error Code:', metricsError.code);
        throw metricsError;
    }

    // 2. Fetch Recent Entries for Timeline
    const { data: entriesData, error: entriesError } = await supabase
        .from('entries')
        .select('id, created_at, ai_summary')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);

    if (entriesError) {
        console.error('Error fetching entries:', entriesError);
    }

    // 3. Process Data
    // Calculate averages
    let totalSleep = 0, countSleep = 0;
    let totalPain = 0, countPain = 0;
    let totalEnergy = 0, countEnergy = 0;

    const metrics = Array.isArray(metricsData) ? metricsData.map(m => {
        if (!m || !m.date) return null;
        try {
            const dateObj = new Date(m.date);
            if (isNaN(dateObj.getTime())) return null;

            if (m.sleep_quality) { totalSleep += m.sleep_quality; countSleep++; }
            if (m.overall_pain) { totalPain += m.overall_pain; countPain++; }
            if (m.energy_level) { totalEnergy += m.energy_level; countEnergy++; }

            return {
                date: format(dateObj, 'MMM dd'),
                sleep_quality: m.sleep_quality,
                energy_level: m.energy_level,
                overall_pain: m.overall_pain
            };
        } catch (e) {
            console.error("SERVER: Error formatting metric row:", e);
            return null;
        }
    }).filter(Boolean) as any[] : [];

    const averages = {
        sleep: countSleep > 0 ? Number((totalSleep / countSleep).toFixed(1)) : 0,
        pain: countPain > 0 ? Number((totalPain / countPain).toFixed(1)) : 0,
        energy: countEnergy > 0 ? Number((totalEnergy / countEnergy).toFixed(1)) : 0,
    };

    return {
        metrics,
        recentEntries: entriesData || [],
        averages
    };
}
