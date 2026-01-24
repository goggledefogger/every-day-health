
import { vi, describe, it, expect, beforeEach } from 'vitest'
import { extractHealthData } from './scribe'
import * as aiSdk from 'ai'
import * as googleSdk from '@ai-sdk/google'

// Mock AI SDK
vi.mock('ai', () => ({
    generateObject: vi.fn()
}))

vi.mock('@ai-sdk/google', () => ({
    google: vi.fn()
}))

vi.mock('@/utils/supabase/server', () => ({
    createClient: vi.fn(() => ({
        auth: {
            getUser: vi.fn(() => Promise.resolve({ data: { user: { id: 'test-user' } } }))
        },
        from: vi.fn(() => ({
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            limit: vi.fn().mockResolvedValue({ data: [], error: null })
        }))
    }))
}))

describe('extractHealthData', () => {
    const originalEnv = process.env

    beforeEach(() => {
        vi.clearAllMocks()
        process.env = { ...originalEnv, GOOGLE_GENERATIVE_AI_API_KEY: 'test-key' }
    })

    it('throws error if API key is missing', async () => {
        delete process.env.GOOGLE_GENERATIVE_AI_API_KEY

        await expect(extractHealthData([])).rejects.toThrow('API Key Configuration Error')
    })

    it('returns extracted data when successful', async () => {
        const mockResult = {
            sleep_quality: 4,
            overall_pain: 2,
            notes: 'Slept well but knee hurts'
        }
            ; (aiSdk.generateObject as any).mockResolvedValue({ object: mockResult })

        const result = await extractHealthData([
            { role: 'user', content: 'I slept okay, but my knee is at a 2.' }
        ])

        expect(result).toEqual(mockResult)
        expect(aiSdk.generateObject).toHaveBeenCalled()
    })
})
