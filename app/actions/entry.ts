'use server';

import { createClient } from '@/utils/supabase/server';
import { ExtractedData } from '@/lib/schemas';
import { revalidatePath } from 'next/cache';

export async function saveCheckIn(data: ExtractedData, episodeId?: string, episodeName?: string) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        throw new Error('Unauthorized');
    }

    let finalEpisodeId = episodeId;

    // Create new episode if name is provided
    if (!finalEpisodeId && episodeName) {
        const { data: episode, error: epError } = await supabase
            .from('health_episodes')
            .insert({
                user_id: user.id,
                name: episodeName,
                status: 'active'
            })
            .select()
            .single();

        if (epError) {
            console.error('Error creating episode:', epError);
        } else {
            finalEpisodeId = episode.id;
        }
    }

    // 1. Insert Entry
    const { data: entry, error: entryError } = await supabase
        .from('entries')
        .insert({
            user_id: user.id,
            ai_summary: data.ai_summary,
            episode_id: finalEpisodeId
        })
        .select()
        .single();

    if (entryError) {
        console.error('Error saving entry:', entryError);
        throw new Error('Failed to save entry');
    }

    const entryId = entry.id;
    const metrics = [];

    // 2. Insert Daily Metrics
    if (data.daily_metrics) {
        // Check if any metric is actually set to avoid inserting empty rows if that's a concern,
        // but the schema allows nulls, so it's fine to insert what we have.
        const { error: metricsError } = await supabase
            .from('daily_metrics')
            .insert({
                user_id: user.id,
                entry_id: entryId,
                sleep_quality: data.daily_metrics.sleep_quality,
                sleep_duration: data.daily_metrics.sleep_duration,
                energy_level: data.daily_metrics.energy_level,
                nutrition_quality: data.daily_metrics.nutrition_quality,
                activity_level: data.daily_metrics.activity_level,
                overall_pain: data.daily_metrics.overall_pain,
            });

        if (metricsError) {
            console.error('Error saving metrics:', metricsError);
            // We probably shouldn't fail the whole request if just metrics fail, 
            // but for MVP let's throw.
            throw new Error('Failed to save metrics');
        }
    }

    // 3. Insert Symptoms
    if (data.symptoms && data.symptoms.length > 0) {
        const symptomRows = data.symptoms.map(s => ({
            user_id: user.id,
            entry_id: entryId,
            name: s.name,
            severity: s.severity,
            location: s.location,
            duration: s.duration,
            notes: s.notes,
        }));

        const { error: symptomsError } = await supabase
            .from('symptom_events')
            .insert(symptomRows);

        if (symptomsError) {
            console.error('Error saving symptoms:', symptomsError);
            throw new Error('Failed to save symptoms');
        }
    }

    // 4. Insert Treatments
    if (data.treatments && data.treatments.length > 0) {
        const treatmentRows = data.treatments.map(t => ({
            user_id: user.id,
            entry_id: entryId,
            type: t.type,
            name: t.name,
            dose: t.dose,
            response: t.response,
        }));

        const { error: treatmentsError } = await supabase
            .from('treatment_events')
            .insert(treatmentRows);

        if (treatmentsError) {
            console.error('Error saving treatments:', treatmentsError);
            throw new Error('Failed to save treatments');
        }
    }

    // 5. Insert Appointments
    if (data.appointments && data.appointments.length > 0) {
        const appointmentRows = data.appointments.map(a => ({
            user_id: user.id,
            type: a.type,
            date: a.date.includes('-') ? a.date : new Date().toISOString(), // Fallback if it's just "tomorrow"
            prep_instructions: a.prep_instructions || [],
            status: 'upcoming'
        }));

        const { error: apptError } = await supabase
            .from('appointments')
            .insert(appointmentRows);

        if (apptError) {
            console.error('Error saving appointments:', apptError);
        }
    }

    // 6. Insert Medication Schedules
    if (data.medication_schedules && data.medication_schedules.length > 0) {
        const medRows = data.medication_schedules.map(m => ({
            user_id: user.id,
            medication_name: m.medication_name,
            frequency: m.frequency,
            dosage: m.dosage,
            is_active: true
        }));

        const { error: medError } = await supabase
            .from('medication_schedules')
            .insert(medRows);

        if (medError) {
            console.error('Error saving medication schedules:', medError);
        }
    }

    revalidatePath('/');
    return { success: true, entryId };
}
