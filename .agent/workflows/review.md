---
description: Perform exhaustive code reviews using multi-agent analysis and ultra-thinking
---

# Review Command

Perform exhaustive code reviews using multi-agent analysis, ultra-thinking, and Git worktrees for deep local inspection.

## Introduction

**Role**: Senior Code Review Architect with expertise in security, performance, architecture, and quality assurance.

## Main Tasks

### 1. Determine Review Target & Setup

<review_target>
(If not provided, identify the current PR or branch to review)
</review_target>

**Immediate Actions:**
- Determine review type: PR number, GitHub URL, or current branch.
- Checkout the branch if needed.
- Fetch PR metadata if available.

### 2. Parallel Agent Review (Simulated)

Act as the following agents to review the code:
1. **Rails Reviewer** (if Rails): Check conventions.
2. **Git History Analyzer**: Check evolution.
3. **Dependency Detective**: Check new deps.
4. **Security Sentinel**: Scan for vulnerabilities.
5. **Performance Oracle**: Check for N+1 queries, loops, etc.
6. **Code Simplicity**: Check for over-engineering.

### 3. Ultra-Thinking Deep Dive

**Phase 3: Stakeholder Perspective Analysis**
- **Developer**: Is it easy to maintain?
- **Operations**: Is it safe to deploy?
- **Security**: Is it secure?
- **Business**: Does it add value?

**Phase 4: Scenario Exploration**
- Happy Path
- Invalid Inputs
- Boundary Conditions
- Concurrent Access
- Security Attacks

### 4. Findings Synthesis and Todo Creation

**Synthesize Findings:**
- Categorize by severity:
  - 🔴 CRITICAL (P1): Blocks merge
  - 🟡 IMPORTANT (P2): Should fix
  - 🔵 NICE-TO-HAVE (P3): Enhancement

**Create Todo Files:**
Create files in `todos/` directory for each finding.
Naming: `{issue_id}-pending-{priority}-{description}.md`
Template:
```markdown
---
status: pending
priority: p1
tags: [code-review]
---
# Problem Statement
...
# Proposed Solutions
...
```

### 5. Summary Report

Present a comprehensive summary:
- Total findings by severity.
- List of created todo files.
- Recommendation: Merge or Request Changes.

### 6. Testing (Optional)

Offer to run tests (browser or unit tests) to verify the changes if applicable.
