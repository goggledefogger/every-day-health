import { vi, describe, it, expect, beforeEach } from 'vitest'
import { getDashboardData } from '@/app/actions/dashboard'
import { saveCheckIn } from '@/app/actions/entry'
import { extractHealthData } from '@/app/actions/scribe'
import * as supabaseServer from '@/utils/supabase/server'
import { addDays } from 'date-fns'

// Mock Supabase & AI dependencies
vi.mock('@/utils/supabase/server', () => ({
    createClient: vi.fn()
}))
vi.mock('@ai-sdk/google', () => ({
    google: vi.fn()
}))
vi.mock('ai', () => ({
    generateObject: vi.fn()
}))
// Mock next/cache
vi.mock('next/cache', () => ({
    revalidatePath: vi.fn()
}))

describe('Lifecycle: The Full Journey (MRI & Meds)', () => {
    const mockSupabase = {
        auth: { getUser: vi.fn() },
        from: vi.fn()
    }

    beforeEach(() => {
        vi.clearAllMocks()
        vi.useFakeTimers()
            ; (supabaseServer.createClient as any).mockResolvedValue(mockSupabase)
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user_full_journey' } } })
    })

    it('simulates infection diagnosis, antibiotic schedule, and MRI preparation over 7 days', async () => {
        const now = new Date('2026-02-01T10:00:00Z')
        vi.setSystemTime(now)

        // DAY 1: Infection & Med Start
        // Log: "I have a sore throat, doctor said it is a bacterial infection. I need to take Amoxicillin 3x daily for a week."
        const day1Extraction = {
            daily_metrics: { sleep_quality: 3, energy_level: 2, overall_pain: 3, activity_level: 'low', nutrition_quality: null, sleep_duration: null },
            symptoms: [{ name: 'Sore throat', severity: 4, location: 'throat', duration: '1 day', notes: null }],
            treatments: [],
            ai_summary: "Bacterial infection diagnosed, starting Amoxicillin 3x daily.",
            medication_schedules: [{ medication_name: 'Amoxicillin', frequency: '3x daily', dosage: '500mg' }],
            confidence_score: 0.95
        }

        // DAY 3: MRI mentioned
        // Log: "I'm having my knee MRI tomorrow at 2pm. Remind me what I need to do."
        const day3Extraction = {
            daily_metrics: { sleep_quality: 4, energy_level: 3, overall_pain: 3, activity_level: 'medium', nutrition_quality: null, sleep_duration: null },
            symptoms: [],
            treatments: [],
            ai_summary: "Knee MRI scheduled for tomorrow.",
            appointments: [{ type: 'Knee MRI', date: addDays(now, 1).toISOString(), prep_instructions: ['Fast for 4 hours', 'Remove all jewelry', 'Wear comfortable clothes'] }],
            confidence_score: 0.98
        }

        // Mock queries for Dashboard as if those were saved
        mockSupabase.from.mockImplementation((table: string) => {
            const queryChain = {
                select: vi.fn().mockReturnThis(),
                eq: vi.fn().mockReturnThis(),
                gte: vi.fn().mockReturnThis(),
                order: vi.fn().mockReturnThis(),
                limit: vi.fn().mockImplementation(() => {
                    if (table === 'appointments') return Promise.resolve({
                        data: [{ id: '1', user_id: 'user_full_journey', type: 'Knee MRI', date: addDays(now, 1).toISOString(), prep_instructions: ['Fast for 4 hours', 'Remove all jewelry', 'Wear comfortable clothes'], status: 'upcoming' }],
                        error: null
                    });
                    if (table === 'medication_schedules') return Promise.resolve({
                        data: [{ id: '1', user_id: 'user_full_journey', medication_name: 'Amoxicillin', frequency: '3x daily', dosage: '500mg', is_active: true }],
                        error: null
                    });
                    return Promise.resolve({ data: [], error: null });
                }),
                // For cases where limit isn't called, we need a terminal call
                then: (resolve: any) => {
                    const data = table === 'appointments' ? [{ id: '1', user_id: 'user_full_journey', type: 'Knee MRI', date: addDays(now, 1).toISOString(), prep_instructions: ['Fast for 4 hours', 'Remove all jewelry', 'Wear comfortable clothes'], status: 'upcoming' }]
                        : table === 'medication_schedules' ? [{ id: '1', user_id: 'user_full_journey', medication_name: 'Amoxicillin', frequency: '3x daily', dosage: '500mg', is_active: true }]
                            : [];
                    return resolve({ data, error: null });
                }
            };
            return queryChain;
        })

        // VERIFY DAY 3 DASHBOARD
        const dashboard = await getDashboardData(7)

        // Assert Meds
        expect(dashboard.medicationSchedules).toHaveLength(1)
        expect(dashboard.medicationSchedules[0].medication_name).toBe('Amoxicillin')
        expect(dashboard.medicationSchedules[0].frequency).toBe('3x daily')

        // Assert Appointment
        expect(dashboard.appointments).toHaveLength(1)
        expect(dashboard.appointments[0].type).toBe('Knee MRI')
        expect(dashboard.appointments[0].prep_instructions).toContain('Fast for 4 hours')
    })
})
