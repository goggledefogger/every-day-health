# Plan: Voice Input Implementation

## Introduction
This plan addresses **Phase 4: Voice Input** of the Everyday Health MVP. The goal is to allow users to dictate their daily check-in instead of typing, making the experience lower friction.

## User Needs (from PRD)
- **Voice and text input**: "Voice strongly recommended" to reduce friction.
- **Natural interaction**: Speak 10-60 seconds about the day.

## Proposed Solution: Web Speech API (Client-Side)

For the MVP, we will use the browser's native **Web Speech API (`SpeechRecognition`)**.
- **Pros**: Free, zero-latency (on supported devices), no backend infrastructure needed, no API keys.
- **Cons**: Browser support varies (Chrome/Safari/Edge good, Firefox behind flags), requires online connection for some browsers.

*Note: If higher accuracy is needed later, we can swap this for a Server Action wrapping OpenAI Whisper.*

### 1. UI Changes
- Add a **Microphone Button** to the `ChatInterface` input area.
- **States**:
    - `Idle`: Mic icon.
    - `Listening`: Pulsing/Red icon, "Listening..." indicator.
    - `Processing`: Converting to text (usually instant).

### 2. Logic (`useSpeechRecognition` hook)
- Create a custom hook `hooks/use-speech-recognition.ts` to manage the API.
- Handle permissions and browser compatibility checks.
- On final result, append text to the input field.

## Implementation Plan

### Phase 1: Foundation
- [ ] Create `hooks/use-speech-recognition.ts`.
    - Handle `window.SpeechRecognition` and `window.webkitSpeechRecognition`.
    - Manage `isListening`, `transcript`, `error` states.

### Phase 2: UI Integration
- [ ] Update `ChatInterface` to include the Mic button.
- [ ] Integrate hook: On click, start listening. On result, `setInput(prev => prev + transcript)`.
- [ ] Visual feedback (pulsing animation when listening).

### Phase 3: Polish & Error Handling
- [ ] Toast notification if microphone permission denied or API unsupported.
- [ ] "Stop Listening" button logic (click again to stop).

## Verification
- **Manual Verification**:
    - Test on Chrome (Desktop) and Safari (iOS/Mac).
    - Verify text appends correctly.
    - Verify "Stop" stops recording.
- **Automated Tests**:
    - Unit test the hook (mocking window.SpeechRecognition).
