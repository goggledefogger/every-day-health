import { createClient } from '@/utils/supabase/server';
import { subDays } from 'date-fns';

/**
 * Seeds a user with a typical "Recovery Week" for QA purposes
 */
export async function seedTypicalWeek(userId: string) {
    const supabase = await createClient();
    const now = new Date();

    // 1. Create a "Knee Rehab" Episode
    const { data: episode } = await supabase
        .from('health_episodes')
        .insert({
            user_id: userId,
            name: "Post-op Knee Recovery",
            status: "active"
        })
        .select()
        .single();

    if (!episode) return;

    // 2. Insert 7 days of metrics
    const dailyMetrics = Array.from({ length: 7 }, (_, i) => {
        const date = subDays(now, 7 - i);
        return {
            user_id: userId,
            sleep_quality: Math.floor(Math.random() * 3) + 2,
            energy_level: Math.floor(Math.random() * 2) + i * 0.5,
            overall_pain: 5 - (i * 0.5),
            created_at: date.toISOString()
        };
    });

    await supabase.from('daily_metrics').insert(dailyMetrics);

    // 3. Add a few specific entries
    await supabase.from('entries').insert([
        {
            user_id: userId,
            ai_summary: "Worst day. High pain after mobility exercises.",
            episode_id: episode.id,
            created_at: subDays(now, 6).toISOString()
        },
        {
            user_id: userId,
            ai_summary: "Feeling much better. PT adherence is 100%.",
            episode_id: episode.id,
            created_at: subDays(now, 1).toISOString()
        }
    ]);
}

/**
 * Purges all health data for a specific test user
 */
export async function cleanupTestData(userId: string) {
    const supabase = await createClient();
    await supabase.from('symptom_events').delete().eq('user_id', userId);
    await supabase.from('treatment_events').delete().eq('user_id', userId);
    await supabase.from('daily_metrics').delete().eq('user_id', userId);
    await supabase.from('entries').delete().eq('user_id', userId);
    await supabase.from('health_episodes').delete().eq('user_id', userId);
}
