import { z } from 'zod';

export const DailyMetricsSchema = z.object({
    sleep_quality: z.number().min(1).max(5).nullable().describe('Sleep quality rating 1-5 (5 is best)'),
    sleep_duration: z.number().nullable().describe('Hours of sleep'),
    energy_level: z.number().min(1).max(5).nullable().describe('Energy level 1-5 (5 is best)'),
    overall_pain: z.number().min(1).max(5).nullable().describe('Overall pain level 1-5 (1 is worst/severe pain, 5 is no pain)'),
    nutrition_quality: z.number().min(1).max(5).nullable().describe('Nutrition quality 1-5 (5 is best)'),
    activity_level: z.enum(['low', 'medium', 'high']).nullable().describe('Activity level'),
});

export const SymptomEventSchema = z.object({
    name: z.string().describe('Name of the symptom'),
    severity: z.number().min(1).max(5).describe('Severity 1-5'),
    location: z.string().nullable().describe('Body location'),
    duration: z.string().nullable().describe('Duration of symptom'),
    notes: z.string().nullable(),
});

export const TreatmentEventSchema = z.object({
    type: z.enum(['medication', 'pt', 'other']).describe('Type of treatment'),
    name: z.string().describe('Name of medication or exercise'),
    dose: z.string().nullable(),
    response: z.enum(['better', 'worse', 'none']).nullable().describe('Perceived response'),
});

export const AppointmentSchema = z.object({
    type: z.string().describe('e.g., MRI, General Checkup, PT'),
    date: z.string().describe('ISO date string if mentioned, or descriptive text like "tomorrow"'),
    prep_instructions: z.array(z.string()).optional().describe('List of prep steps if mentioned'),
});

export const MedicationScheduleSchema = z.object({
    medication_name: z.string(),
    frequency: z.string().describe('e.g., 3x daily, every morning'),
    dosage: z.string().nullable(),
});

export const ExtractionSchema = z.object({
    daily_metrics: DailyMetricsSchema,
    symptoms: z.array(SymptomEventSchema),
    treatments: z.array(TreatmentEventSchema),
    ai_summary: z.string().describe('Short summary of the check-in'),
    episode_suggestion: z.object({
        type: z.enum(['new', 'link', 'none']).describe('Whether this belongs to a new episode, an existing one, or none'),
        name: z.string().optional().describe('Suggested title for the episode/case'),
        reason: z.string().optional().describe('Why this belongs to this episode'),
    }).nullable().optional(),
    appointments: z.array(AppointmentSchema).optional(),
    medication_schedules: z.array(MedicationScheduleSchema).optional(),
    confidence_score: z.number().min(0).max(1).describe('Confidence in extraction'),
});

export type ExtractedData = z.infer<typeof ExtractionSchema>;
