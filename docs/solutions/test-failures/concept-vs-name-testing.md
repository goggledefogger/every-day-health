---
title: Concept vs Name Testing Pattern
category: test-failures
---

# Concept vs Name Testing Pattern

## Symptom
Tests breaking frequently during design polish or copy updates (e.g., renaming "Vitality" to "Energy"), even though the underlying functionality remains identical.

## Root Cause
Tests were bound to specific UI labels using `screen.getByText(/Some Label/i)`. This couples the test suite to the visual layer rather than the semantic "Concept" of the component.

## Solution
Transition to **Concept-based selectors** using `data-testid`.

1. **Tag the Concept**: Add a stable ID to the important element.
   ```tsx
   // Before
   <h2 className="...">Longitudinal Trends</h2>
   
   // After (Concept-based)
   <h2 className="..." data-testid="trends-chart-title">Longitudinal Trends</h2>
   ```

2. **Select the Concept**: Update tests to use `getByTestId`.
   ```typescript
   // Resilient to renaming
   expect(screen.getByTestId('trends-chart-title')).toBeDefined();
   ```

## Benefits
- **Design Agility**: Change copy/labels without breaking CI.
- **Improved Intent**: The code clearly documents *what* is critical for testing.
- **Scalability**: Works with internationalization (i18n) since IDs remain constant across languages.
