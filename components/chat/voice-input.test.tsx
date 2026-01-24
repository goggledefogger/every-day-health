
import { render, screen, fireEvent } from '@testing-library/react'
import { vi, describe, it, expect } from 'vitest'
import VoiceInput from './voice-input'
import * as useSpeechRecognitionHook from '@/hooks/use-speech-recognition'

// Mock hook
vi.mock('@/hooks/use-speech-recognition', () => ({
    useSpeechRecognition: vi.fn()
}))

describe('VoiceInput', () => {
    it('does not render if not supported', () => {
        ; (useSpeechRecognitionHook.useSpeechRecognition as any).mockReturnValue({
            isSupported: false
        })
        render(<VoiceInput onTranscript={vi.fn()} />)
        expect(screen.queryByRole('button')).toBeNull()
    })

    it('renders mic button if supported', () => {
        ; (useSpeechRecognitionHook.useSpeechRecognition as any).mockReturnValue({
            isSupported: true,
            isListening: false
        })
        render(<VoiceInput onTranscript={vi.fn()} />)
        expect(screen.getByTitle('Start voice input')).toBeDefined()
    })

    it('toggles listening state', () => {
        const startMock = vi.fn()
        const stopMock = vi.fn()

            // Initial state: not listening
            ; (useSpeechRecognitionHook.useSpeechRecognition as any).mockReturnValue({
                isSupported: true,
                isListening: false,
                startListening: startMock,
                stopListening: stopMock
            })

        const { rerender } = render(<VoiceInput onTranscript={vi.fn()} />)
        fireEvent.click(screen.getByTitle('Start voice input'))
        expect(startMock).toHaveBeenCalled()

            // Listening state
            ; (useSpeechRecognitionHook.useSpeechRecognition as any).mockReturnValue({
                isSupported: true,
                isListening: true,
                startListening: startMock,
                stopListening: stopMock
            })
        rerender(<VoiceInput onTranscript={vi.fn()} />)

        expect(screen.getByTitle('Stop listening')).toBeDefined()
        fireEvent.click(screen.getByTitle('Stop listening'))
        expect(stopMock).toHaveBeenCalled()
    })

    it('calls onTranscript when transcript changes', () => {
        const onTranscript = vi.fn()
        const resetTranscript = vi.fn()

            ; (useSpeechRecognitionHook.useSpeechRecognition as any).mockReturnValue({
                isSupported: true,
                transcript: 'Hello',
                resetTranscript
            })

        render(<VoiceInput onTranscript={onTranscript} />)

        expect(onTranscript).toHaveBeenCalledWith('Hello')
        expect(resetTranscript).toHaveBeenCalled()
    })
})
