---
title: Concept vs Name Testing Strategy
category: testing-best-practices
---

# Concept vs Name Testing Strategy

## Philosophy
When writing UI tests, avoid binding tests to specific text labels (the "Name") that are likely to change during design polish. Instead, bind tests to the underlying "Concept" or "Function" using stable selectors.

## Why?
- **Design Agility**: We can rename "Vitality" back to "Energy" or "Health Trends" to "Longitudinal Insights" without breaking a single test.
- **Localization**: Tests pass across different languages if they rely on machine-readable IDs.
- **Clarity**: `getByTestId('stat-value-sleep')` clearly communicates *what* is being tested.

## Best Practices
1. **Use `data-testid`**: Attach unique, descriptive IDs to key functional elements.
2. **Prioritize Roles**: If an element has a semantic ARIA role (e.g., `role="alert"`), use that first.
3. **Regex for Text**: If you must use text, use case-insensitive regex (e.g., `/Save/i`) to allow minor case changes.

## Examples
**Fragile (Label-based):**
```typescript
expect(screen.getByText("Health Trends")).toBeDefined();
```

**Resilient (Concept-based):**
```typescript
expect(screen.getByTestId("trends-chart-title")).toBeDefined();
```
