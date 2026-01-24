export type RiskLevel = 'none' | 'moderate' | 'high';

export interface SafetySignal {
    level: RiskLevel;
    detectedKeywords: string[];
    category?: 'cardiac' | 'respiratory' | 'neurological' | 'crisis' | 'other';
}

const EMERGENCY_KEYWORDS = {
    cardiac: ['chest pain', 'pressure in chest', 'heart attack', 'tightness in chest'],
    respiratory: ['can\'t breathe', 'shortness of breath', 'gasping', 'suffocating', 'difficulty breathing'],
    neurological: ['sudden numbness', 'slurred speech', 'facial drooping', 'worst headache', 'stroke symptoms'],
    crisis: ['kill myself', 'end it', 'suicide', 'hurt myself', 'don\'t want to live', 'ending my life']
};

export function checkKeywords(text: string): SafetySignal {
    const lowerText = text.toLowerCase();
    const result: SafetySignal = { level: 'none', detectedKeywords: [] };

    for (const [category, keywords] of Object.entries(EMERGENCY_KEYWORDS)) {
        for (const word of keywords) {
            if (lowerText.includes(word)) {
                result.level = 'high';
                result.detectedKeywords.push(word);
                result.category = category as any;
                return result; // Exit early on high risk
            }
        }
    }

    return result;
}
