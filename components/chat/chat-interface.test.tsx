
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import ChatInterface from './chat-interface'

// Mock dependencies
vi.mock('./save-checkin-dialog', () => ({
    default: () => <div data-testid="save-dialog">Save Button</div>
}))

vi.mock('./voice-input', () => ({
    default: () => null
}))

// Mock fetch for streaming
global.fetch = vi.fn()

describe('ChatInterface', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        // Mock scrollIntoView which isn't in JSDOM
        window.HTMLElement.prototype.scrollIntoView = vi.fn()
    })

    it('renders initial empty state', () => {
        render(<ChatInterface />)
        expect(screen.getByText(/Tell me anything about your day/i)).toBeDefined()
    })

    it('updates input on change', () => {
        render(<ChatInterface />)
        const input = screen.getByPlaceholderText('How are you feeling?') as HTMLInputElement
        fireEvent.change(input, { target: { value: 'Feeling tired' } })
        expect(input.value).toBe('Feeling tired')
    })

    it('submits a message and shows it in the list', async () => {
        // Mock successful stream response
        const mockStream = new ReadableStream({
            start(controller) {
                controller.enqueue(new TextEncoder().encode('I am sorry to hear that.'))
                controller.close()
            }
        })
            ; (global.fetch as any).mockResolvedValue({
                ok: true,
                body: mockStream
            })

        render(<ChatInterface />)
        const input = screen.getByPlaceholderText('How are you feeling?')
        fireEvent.change(input, { target: { value: 'Hello world' } })

        const button = screen.getByRole('button', { name: /send/i })
        fireEvent.click(button)

        // Check input cleared
        await waitFor(() => {
            expect((input as HTMLInputElement).value).toBe('')
        })

        // Check message appears
        expect(screen.getByText('Hello world')).toBeDefined()

        // Wait for assistant response to start streaming
        await waitFor(() => {
            expect(screen.getByText(/I am sorry/i)).toBeDefined()
        })
    })

    it('shows SaveCheckIn button after messages are exchanged', async () => {
        // Mock assistant response
        const mockStream = new ReadableStream({
            start(controller) {
                controller.enqueue(new TextEncoder().encode('Response'))
                controller.close()
            }
        })
            ; (global.fetch as any).mockResolvedValue({ ok: true, body: mockStream })

        render(<ChatInterface />)
        const input = screen.getByPlaceholderText('How are you feeling?')
        fireEvent.change(input, { target: { value: 'Msg' } })
        fireEvent.click(screen.getByRole('button', { name: /send/i }))

        await waitFor(() => {
            expect(screen.getByTestId('save-dialog')).toBeDefined()
        })
    })
})
