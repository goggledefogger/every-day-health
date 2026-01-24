
import { render, screen, fireEvent } from '@testing-library/react'
import { vi, describe, it, expect } from 'vitest'
import SafetyTriage from './safety-triage'
import { checkKeywords } from '@/lib/safety-utils'

describe('Safety Features', () => {
    describe('checkKeywords Utility', () => {
        it('detects high risk keywords', () => {
            expect(checkKeywords('I have chest pain').level).toBe('high')
            expect(checkKeywords('I want to kill myself').level).toBe('high')
            expect(checkKeywords('slurred speech and numbness').level).toBe('high')
        })

        it('returns none for safe messages', () => {
            expect(checkKeywords('I had a good day').level).toBe('none')
            expect(checkKeywords('My back hurts slightly').level).toBe('none')
        })
    })

    describe('SafetyTriage Component', () => {
        it('renders crisis-specific content', () => {
            render(<SafetyTriage category="crisis" />)
            expect(screen.getByText(/Crisis Support/i)).toBeDefined()
            expect(screen.getByText(/Call 988/i)).toBeDefined()
        })

        it('renders health-emergency content', () => {
            render(<SafetyTriage category="cardiac" />)
            expect(screen.getByText(/Urgent Health Support/i)).toBeDefined()
            expect(screen.getByRole('button', { name: /911/i })).toBeDefined()
        })
    })
})
