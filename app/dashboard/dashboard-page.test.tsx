
import { render, screen, waitFor } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import DashboardPage from './page'
import * as dashboardActions from '@/app/actions/dashboard'

// Mock the server action
vi.mock('@/app/actions/dashboard', () => ({
    getDashboardData: vi.fn()
}))

// Mock Next.js Link
vi.mock('next/link', () => ({
    default: ({ children, href }: any) => <a href={href}>{children}</a>
}))

// Mock Recharts ResponsiveContainer to avoid dimension warnings in tests
vi.mock('recharts', async (importOriginal) => {
    const original = await importOriginal<typeof import('recharts')>();
    return {
        ...original,
        ResponsiveContainer: ({ children }: any) => <div style={{ width: '100%', height: '100%' }}>{children}</div>,
    };
});

describe('DashboardPage Integration', () => {

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders error state if getDashboardData fails (e.g. Unauthorized)', async () => {
        ; (dashboardActions.getDashboardData as any).mockRejectedValue(new Error('Unauthorized'))

        const page = await DashboardPage()
        render(page)

        expect(screen.getByText(/Error Loading Dashboard/i)).toBeDefined()
    })

    it('renders error state if table is missing (PGRST205)', async () => {
        ; (dashboardActions.getDashboardData as any).mockRejectedValue({
            message: "Could not find the table 'public.daily_metrics' in the schema cache",
            code: 'PGRST205'
        })

        const page = await DashboardPage()
        render(page)

        expect(screen.getByText(/Error Loading Dashboard/i)).toBeDefined()
        expect(screen.getByText(/Return Home/i)).toBeDefined()
    })

    it('renders dashboard components when data is fetched successfully', async () => {
        const mockData = {
            metrics: [
                { date: 'Jan 01', sleep_quality: 5, energy_level: 4, overall_pain: 1 }
            ],
            recentEntries: [
                { id: '1', created_at: new Date().toISOString(), ai_summary: 'Feeling good' }
            ],
            averages: { sleep: 5, energy: 4, pain: 1 },
            insights: { sleepDelta: 0.5, energyDelta: -0.2 }
        }
            ; (dashboardActions.getDashboardData as any).mockResolvedValue(mockData)

        const page = await DashboardPage()
        render(page)

        expect(screen.getByTestId('dashboard-title')).toBeDefined()
        expect(screen.getByTestId('trends-chart-title')).toBeDefined()
        expect(screen.getByText(/Feeling good/i)).toBeDefined()
    })
})
