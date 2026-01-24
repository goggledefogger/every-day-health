---
description: Document a recently solved problem to compound your team's knowledge
---

# Compound Command

Document a recently solved problem to compound your team's knowledge.

## Purpose

Captures problem solutions while context is fresh, creating structured documentation in `docs/solutions/`.

## Inputs

<context>
(If not provided, use the recent conversation history and solved task)
</context>

## Execution Steps

### 1. Context Analysis & Solution Extraction
- Identify the problem type, symptom, and root cause.
- Extract the working solution with code examples.
- Identify related documentation or issues.

### 2. Documentation Creation

Create a markdown file in `docs/solutions/[category]/[filename].md`.

**Categories:**
- build-errors/
- test-failures/
- runtime-errors/
- performance-issues/
- database-issues/
- security-issues/
- ui-bugs/
- logic-errors/

**Content Structure:**
```markdown
---
title: [Problem Title]
category: [Category]
---

# [Problem Title]

## Symptom
[Error message or behavior]

## Root Cause
[Explanation]

## Solution
[Step by step fix]
```

### 3. Review

Review the generated documentation for clarity and accuracy.
Ensure it follows the "Compound Engineering" philosophy: make the next unit of work easier.

### 4. Commit

Commit the new documentation to the repository.
