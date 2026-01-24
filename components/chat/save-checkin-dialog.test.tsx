import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import SaveCheckIn from './save-checkin-dialog'
import * as scribeActions from '@/app/actions/scribe'
import * as entryActions from '@/app/actions/entry'

// Mock server actions
vi.mock('@/app/actions/scribe', () => ({
    extractHealthData: vi.fn()
}))
vi.mock('@/app/actions/entry', () => ({
    saveCheckIn: vi.fn()
}))

// Mock UI components that might cause issues
vi.mock('@/components/ui/dialog', () => ({
    Dialog: ({ children, open }: any) => open ? <div data-testid="dialog">{children}</div> : null,
    DialogContent: ({ children }: any) => <div>{children}</div>,
    DialogHeader: ({ children }: any) => <div data-testid="dialog-header">{children}</div>,
    DialogTitle: ({ children }: any) => <h2>{children}</h2>,
    DialogDescription: ({ children }: any) => <p>{children}</p>,
    DialogFooter: ({ children }: any) => <div>{children}</div>,
}))

// Mock sonner
const { mockToast } = vi.hoisted(() => {
    return { mockToast: { error: vi.fn() } }
})
vi.mock('sonner', () => ({ toast: mockToast }))

describe('SaveCheckIn', () => {
    const mockOnSave = vi.fn()
    const mockMessages = [
        { role: 'user', content: 'I slept well' },
        { role: 'assistant', content: 'Good.' }
    ]

    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders the save button', () => {
        render(<SaveCheckIn messages={mockMessages} onSave={mockOnSave} />)
        expect(screen.getByText(/Save Check-in/i)).toBeDefined()
    })

    it('opens dialog and starts extraction on click', async () => {
        // Mock extraction response
        const mockData = {
            ai_summary: "User slept well",
            daily_metrics: { sleep_quality: 5, energy_level: 4, overall_pain: 1, nutrition_quality: null, activity_level: null, sleep_duration: null },
            symptoms: [],
            treatments: [],
            confidence_score: 0.9
        }
            ; (scribeActions.extractHealthData as any).mockResolvedValue(mockData)

        render(<SaveCheckIn messages={mockMessages} onSave={mockOnSave} />)

        fireEvent.click(screen.getByText(/Save Check-in/i))

        // Should show loading state initially
        expect(screen.getByText(/Analyzing conversation/i)).toBeDefined()

        // Wait for extraction to finish
        await waitFor(() => {
            expect(screen.getByText(/User slept well/i)).toBeDefined()
        })

        // Helper to find by text content broadly
        expect(screen.getByText((content) => content.includes("Sleep Quality"))).toBeDefined()
    })

    it('calls saveCheckIn and closes on confirm', async () => {
        const mockData = {
            ai_summary: "User slept well",
            daily_metrics: { sleep_quality: 5, energy_level: 4, overall_pain: 1, nutrition_quality: null, activity_level: null, sleep_duration: null },
            symptoms: [],
            treatments: [],
            confidence_score: 0.9
        }
            ; (scribeActions.extractHealthData as any).mockResolvedValue(mockData)
            ; (entryActions.saveCheckIn as any).mockResolvedValue({ success: true, entryId: '123' })

        render(<SaveCheckIn messages={mockMessages} onSave={mockOnSave} />)

        // Open
        fireEvent.click(screen.getByText(/Save Check-in/i))

        // Wait for results
        await waitFor(() => {
            expect(screen.getByText(/Save to Log/i)).toBeDefined()
        })

        // Click Save
        fireEvent.click(screen.getByText(/Save to Log/i))

        // Verify save action called
        await waitFor(() => {
            expect(entryActions.saveCheckIn).toHaveBeenCalledWith(mockData, undefined, "")
            expect(mockOnSave).toHaveBeenCalled()
        })
    })

    it('handles save errors', async () => {
        const mockData = {
            ai_summary: "User slept well",
            daily_metrics: { sleep_quality: 5, energy_level: 4, overall_pain: 1, nutrition_quality: null, activity_level: null, sleep_duration: null },
            symptoms: [],
            treatments: [],
            confidence_score: 0.9
        }
            ; (scribeActions.extractHealthData as any).mockResolvedValue(mockData)
            ; (entryActions.saveCheckIn as any).mockRejectedValue(new Error("DB Error"))

        // Mock console.error to keep output clean
        const consoleErrorMock = vi.spyOn(console, 'error').mockImplementation(() => { })

        render(<SaveCheckIn messages={mockMessages} onSave={mockOnSave} />)

        // Open & Wait
        fireEvent.click(screen.getByText(/Save Check-in/i))
        await waitFor(() => expect(screen.getByText(/Save to Log/i)).toBeDefined())

        // Click Save
        fireEvent.click(screen.getByText(/Save to Log/i))

        // Verify toast called
        await waitFor(() => {
            expect(mockToast.error).toHaveBeenCalledWith(expect.stringContaining("Failed to save"))
        })

        consoleErrorMock.mockRestore()
    })
})
