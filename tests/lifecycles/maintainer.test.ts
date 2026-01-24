import { vi, describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { getDashboardData } from '@/app/actions/dashboard'
import * as supabaseServer from '@/utils/supabase/server'
import { format, subDays, addDays } from 'date-fns'

// Mock Supabase
vi.mock('@/utils/supabase/server', () => ({
    createClient: vi.fn()
}))

describe('Lifecycle: The Maintainer (7-Day PT Recovery)', () => {
    const mockSupabase = {
        auth: { getUser: vi.fn() },
        from: vi.fn()
    }

    beforeEach(() => {
        vi.clearAllMocks()
        vi.useFakeTimers()
            ; (supabaseServer.createClient as any).mockResolvedValue(mockSupabase)
        mockSupabase.auth.getUser.mockResolvedValue({ data: { user: { id: 'user_maintainer' } } })
    })

    it('simulates consistent PT logging and verifies "Vitality" improvement on Dashboard', async () => {
        // DAY 1: Start Episode
        const now = new Date('2026-01-01T10:00:00Z')
        vi.setSystemTime(now)

        // Mock data for Day 1-7
        const mockDailyData = Array.from({ length: 7 }, (_, i) => ({
            date: addDays(now, i).toISOString(),
            sleep_quality: 3 + (i * 0.2), // slow improvement
            energy_level: 2 + (i * 0.4),  // energy improves with rehab
            overall_pain: 4 - (i * 0.3)   // pain decreases
        }))

        // Mock dashboard return
        mockSupabase.from.mockImplementation((table: string) => {
            if (table === 'daily_metrics') return {
                select: vi.fn().mockReturnThis(),
                eq: vi.fn().mockReturnThis(),
                gte: vi.fn().mockReturnThis(),
                order: vi.fn().mockResolvedValue({ data: mockDailyData, error: null })
            }
            return {
                select: vi.fn().mockReturnThis(),
                eq: vi.fn().mockReturnThis(),
                gte: vi.fn().mockReturnThis(),
                order: vi.fn().mockReturnThis(),
                limit: vi.fn().mockResolvedValue({ data: [], error: null })
            }
        })

        // VERIFY DAY 7 DASHBOARD
        vi.setSystemTime(addDays(now, 6))
        const data = await getDashboardData(7)

        // Averages should reflect the 7-day span
        expect(data.averages.energy).toBeGreaterThan(2.5) // Initial was 2
        expect(data.insights.energyDelta).toBeGreaterThan(0) // Should be positive
    })
})
