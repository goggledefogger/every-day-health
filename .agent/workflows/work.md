---
description: Execute work plans efficiently while maintaining quality and finishing features
---

# Work Plan Execution Command

Execute a work plan efficiently while maintaining quality and finishing features.

## Introduction

This command takes a work document (plan, specification, or todo file) and executes it systematically. The focus is on **shipping complete features** by understanding requirements quickly, following existing patterns, and maintaining quality throughout.

## Input Document

<input_document>
(If not provided, ask user for the plan file path or text)
</input_document>

## Execution Workflow

### Phase 1: Quick Start

1. **Read Plan and Clarify**

   - Read the work document completely
   - Review any references or links provided in the plan
   - If anything is unclear or ambiguous, ask clarifying questions now
   - Get user approval to proceed
   - **Do not skip this** - better to ask questions now than build the wrong thing

2. **Setup Environment**

   First, check the current branch.
   If on the default branch, create a new feature branch or confirm with user.

3. **Initialize Task Tracking**
   - Use `task_boundary` and `task.md` to break plan into actionable tasks.
   - Include dependencies between tasks
   - Prioritize based on what needs to be done first
   - Include testing and quality check tasks
   - Keep tasks specific and completable

### Phase 2: Execute

1. **Task Execution Loop**

   For each task in priority order:

   ```
   while (tasks remain):
     - Mark task as in-progress in task.md
     - Read any referenced files from the plan
     - Look for similar patterns in codebase
     - Implement following existing conventions
     - Write tests for new functionality
     - Run tests after changes
     - Mark task as completed in task.md
     - Mark off the corresponding checkbox in the plan file ([ ] → [x])
   ```

   **IMPORTANT**: Always update the original plan document by checking off completed items. Use `replace_file_content` to change `- [ ]` to `- [x]` for each task you finish.

2. **Incremental Commits**

   After completing each task, likely commit the changes:
   ```bash
   git add <related files>
   git commit -m "feat(scope): description"
   ```

3. **Follow Existing Patterns**

   - The plan should reference similar code - read those files first
   - Match naming conventions exactly
   - Reuse existing components where possible
   - Follow project coding standards (see CLAUDE.md)

4. **Test Continuously**

   - Run relevant tests after each significant change
   - Don't wait until the end to test

5. **Track Progress**
   - Keep `task.md` updated.
   - Notify user of major milestones.

### Phase 3: Quality Check

1. **Run Core Quality Checks**

   Always run before submitting:
   ```bash
   # Run full test suite
   npm test # or equivalent
   # Run linting
   npm run lint # or equivalent
   ```

2. **Final Validation**
   - All tasks completed
   - All tests pass
   - Linting passes

### Phase 4: Ship It

1. **Create Commit**
   Make sure everything is committed.

2. **Capture Screenshots (Optional/If Web)**
   If UI changes were made, verify them visually.

3. **Create Pull Request**
   Push the branch and create a PR description.
   
   ```bash
   git push -u origin feature-branch-name
   gh pr create --title "Feature: ..." --body "..."
   ```

4. **Notify User**
   - Summarize what was completed
   - Link to PR
   - Suggest next steps

## Key Principles

- **Start Fast, Execute Faster**: Get clarification, then execute.
- **The Plan is Your Guide**: Follow the plan references.
- **Test As You Go**: Continuous testing.
- **Ship Complete Features**: Finish the feature.
