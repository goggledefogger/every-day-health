import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import ChatInterface from './chat-interface'

// Mock ScrollArea and other UI components to avoid complex DOM structure issues in test
vi.mock('@/components/ui/scroll-area', () => ({
    ScrollArea: ({ children }: any) => <div data-testid="scroll-area">{children}</div>
}))
vi.mock('@/components/ui/card', () => ({
    Card: ({ children }: any) => <div>{children}</div>
}))

describe('ChatInterface', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        // Mock fetch
        global.fetch = vi.fn()
    })

    it('renders the empty state correctly', () => {
        render(<ChatInterface />)
        expect(screen.getByText('Tell me anything about your day.')).toBeDefined()
    })

    it('submits the form and displays user message', async () => {
        const mockResponse = {
            body: {
                getReader: () => ({
                    read: vi.fn()
                        .mockResolvedValueOnce({ done: false, value: new TextEncoder().encode('Hello back') })
                        .mockResolvedValueOnce({ done: true })
                })
            }
        }
            ; (global.fetch as any).mockResolvedValue(mockResponse)

        render(<ChatInterface />)

        const input = screen.getByPlaceholderText('How are you feeling?')
        fireEvent.change(input, { target: { value: 'Hello world' } })

        const button = screen.getByRole('button', { name: /send/i })
        fireEvent.click(button)

        // Check input cleared
        expect((input as HTMLInputElement).value).toBe('')

        // Check user message displayed
        await waitFor(() => {
            expect(screen.getByText('Hello world')).toBeDefined()
        })

        // Check fetch called
        expect(global.fetch).toHaveBeenCalledWith('/api/chat', expect.objectContaining({
            method: 'POST',
            body: expect.stringContaining('Hello world')
        }))
    })
})
