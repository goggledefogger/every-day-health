import { render, screen } from '@testing-library/react'
import { vi, describe, it, expect } from 'vitest'
import HealthTrendsChart from './health-trends-chart'
import StatCards from './stat-cards'
import RecentEntries from './recent-entries'

// Mock Recharts specifically as it often has issues in JSDOM
vi.mock('recharts', () => ({
    ResponsiveContainer: ({ children }: any) => <div>{children}</div>,
    LineChart: ({ children }: any) => <div>{children}</div>,
    Line: () => null,
    XAxis: () => null,
    YAxis: () => null,
    CartesianGrid: () => null,
    Tooltip: () => null,
    Legend: () => null,
}))

describe('Dashboard Components', () => {
    describe('HealthTrendsChart', () => {
        it('renders empty state when no data', () => {
            render(<HealthTrendsChart data={[]} />)
            expect(screen.getByText(/No data available/i)).toBeDefined()
        })

        it('renders chart title when data exists', () => {
            const data = [{ date: 'Jan 01', sleep_quality: 5, energy_level: 4, overall_pain: 1 }]
            render(<HealthTrendsChart data={data} />)
            expect(screen.getByTestId('trends-chart-title')).toBeDefined()
        })
    })

    describe('StatCards', () => {
        it('renders averages correctly', () => {
            const averages = { sleep: 4.5, pain: 1.2, energy: 3.8 }
            render(<StatCards averages={averages} />)
            expect(screen.getByTestId('stat-value-sleep').textContent).toBe('4.5')
            expect(screen.getByTestId('stat-value-pain').textContent).toBe('1.2')
            expect(screen.getByTestId('stat-value-energy').textContent).toBe('3.8')
        })
    })

    describe('RecentEntries', () => {
        it('renders list of entries', () => {
            const entries = [
                { id: '1', created_at: new Date().toISOString(), ai_summary: 'Slept well' },
                { id: '2', created_at: new Date().toISOString(), ai_summary: 'Feeling okay' }
            ]
            render(<RecentEntries entries={entries} />)
            expect(screen.getByText('Slept well')).toBeDefined()
            expect(screen.getByText('Feeling okay')).toBeDefined()
        })
    })
})
