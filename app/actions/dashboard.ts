'use server';

import { createClient } from '@/utils/supabase/server';
import { addDays, format, subDays } from 'date-fns';

export interface DashboardData {
    metrics: any[];
    recentEntries: any[];
    averages: {
        sleep: number;
        pain: number;
        energy: number;
    };
    insights: {
        sleepDelta: number;
        energyDelta: number;
    };
    symptoms: any[];
    treatments: any[];
    appointments: any[];
    medicationSchedules: any[];
}

export async function getDashboardData(days = 7): Promise<DashboardData> {
    const supabase = await createClient();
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

    // Advanced Insights: Calculate Trends (Delta)
    // Compare most recent 3 entries vs previous 4
    const sorted = [...metrics].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const recent = sorted.slice(0, 3);
    const previous = sorted.slice(3, 7);

    const getAvg = (arr: any[], key: string) => {
        const vals = arr.map(a => a[key]).filter(v => v != null);
        return vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    };

    const trends = {
        sleep: {
            current: getAvg(recent, 'sleep_quality'),
            prev: getAvg(previous, 'sleep_quality')
        },
        energy: {
            current: getAvg(recent, 'energy_level'),
            prev: getAvg(previous, 'energy_level')
        }
    };

    const { data: symptoms, error: sympError } = await supabase
        .from('symptom_events')
        .select('*')
        .gte('created_at', startDate)
        .order('created_at', { ascending: false });

    const { data: treatments, error: treatError } = await supabase
        .from('treatment_events')
        .select('*')
        .gte('created_at', startDate)
        .order('created_at', { ascending: false });

    const { data: appointments, error: apptError } = await supabase
        .from('appointments')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'upcoming')
        .order('date', { ascending: true });

    const { data: medSchedules, error: medError } = await supabase
        .from('medication_schedules')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .order('medication_name', { ascending: true });

    return {
        metrics,
        recentEntries: entriesData || [],
        averages,
        symptoms: symptoms || [],
        treatments: treatments || [],
        appointments: appointments || [],
        medicationSchedules: medSchedules || [],
        insights: {
            sleepDelta: (trends.sleep.current && trends.sleep.prev) ? Number((trends.sleep.current - trends.sleep.prev).toFixed(1)) : 0,
            energyDelta: (trends.energy.current && trends.energy.prev) ? Number((trends.energy.current - trends.energy.prev).toFixed(1)) : 0,
        }
    };
}
