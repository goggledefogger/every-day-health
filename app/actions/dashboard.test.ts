
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { getDashboardData } from './dashboard'
import * as supabaseServer from '@/utils/supabase/server'

// Mock createClient
vi.mock('@/utils/supabase/server', () => ({
    createClient: vi.fn()
}))

describe('getDashboardData', () => {
    const mockSupabase = {
        auth: {
            getUser: vi.fn()
        },
        from: vi.fn()
    }

    beforeEach(() => {
        vi.clearAllMocks()
            ; (supabaseServer.createClient as any).mockResolvedValue(mockSupabase)
    })

    it('throws if unauthorized', async () => {
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: null } })
        await expect(getDashboardData()).rejects.toThrow('Unauthorized')
    })

    it('calculates averages and returns data correctly', async () => {
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user1' } } })

        // Mock DB chains
        const mockMetrics = [
            { date: '2026-01-22T00:00:00Z', sleep_quality: 4, energy_level: 3, overall_pain: 2 },
            { date: '2026-01-23T00:00:00Z', sleep_quality: 2, energy_level: 4, overall_pain: 4 }
        ]
        const mockEntries = [
            { id: '1', created_at: '2026-01-23T10:00:00Z', ai_summary: 'Test summary' }
        ]

        // Mock chained calls for metrics
        const metricsChain = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            gte: vi.fn().mockReturnThis(),
            order: vi.fn().mockResolvedValue({ data: mockMetrics, error: null })
        }

        // Mock chained calls for entries
        const entriesChain = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            limit: vi.fn().mockResolvedValue({ data: mockEntries, error: null })
        }

        // Mock chained calls for generic tables (symptoms/treatments)
        const genericChain = {
            select: vi.fn().mockReturnThis(),
            gte: vi.fn().mockReturnThis(),
            order: vi.fn().mockResolvedValue({ data: [], error: null })
        }

        mockSupabase.from.mockImplementation((table: string) => {
            if (table === 'daily_metrics') return metricsChain
            if (table === 'entries') return entriesChain
            if (table === 'symptom_events' || table === 'treatment_events') return genericChain
            return { select: vi.fn() }
        })

        const result = await getDashboardData()

        expect(result.metrics).toHaveLength(2)
        // Averages: Sleep (4+2)/2 = 3. Energy (3+4)/2 = 3.5. Pain (2+4)/2 = 3.
        expect(result.averages).toEqual({
            sleep: 3,
            energy: 3.5,
            pain: 3
        })
        expect(result.recentEntries).toHaveLength(1)
        expect(result.recentEntries[0].ai_summary).toBe('Test summary')
    })

    it('handles empty data', async () => {
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user1' } } })

        // Return null/empty
        const metricsChain = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            gte: vi.fn().mockReturnThis(),
            order: vi.fn().mockResolvedValue({ data: [], error: null })
        }
        const entriesChain = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            limit: vi.fn().mockResolvedValue({ data: [], error: null })
        }

        const genericChain = {
            select: vi.fn().mockReturnThis(),
            gte: vi.fn().mockReturnThis(),
            order: vi.fn().mockResolvedValue({ data: [], error: null })
        }

        mockSupabase.from.mockImplementation((table: string) => {
            if (table === 'daily_metrics') return metricsChain
            if (table === 'entries') return entriesChain
            if (table === 'symptom_events' || table === 'treatment_events') return genericChain
            return {}
        })

        const result = await getDashboardData()

        expect(result.averages).toEqual({ sleep: 0, energy: 0, pain: 0 })
        expect(result.metrics).toEqual([])
    })

    it('logs detailed error if metrics fetch fails', async () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { })
        const mockError = { message: 'DB Error', code: 'PGRST123', details: 'detailed help', hint: 'try this' }
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user1' } } })

        const metricsChain = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            gte: vi.fn().mockReturnThis(),
            order: vi.fn().mockResolvedValue({ data: null, error: mockError })
        }
        mockSupabase.from.mockImplementation((table: string) => {
            if (table === 'daily_metrics') return metricsChain
            return {
                select: vi.fn().mockReturnThis(),
                eq: vi.fn().mockReturnThis(),
                gte: vi.fn().mockReturnThis(),
                order: vi.fn().mockReturnThis(),
                limit: vi.fn().mockResolvedValue({ data: [], error: null }),
                // for symptoms/treatments which use order() at the end
                // wait, if we call .order() we need it to resolve
            }
        })

        await expect(getDashboardData()).rejects.toEqual(mockError)
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Daily Metrics Fetch Error'), expect.any(String))
        consoleSpy.mockRestore()
    })
})
