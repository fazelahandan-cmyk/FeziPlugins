---
name: fezi-books
description: "Use for FEZI Books workflows. Organize Persian OCR, manuscript editing and book workflows with text validation and readable layouts."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Books

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect supplied document pages.
2. Extract and proofread text.
3. Structure chapters and typography.
4. Package the edited manuscript.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Clean up this OCR from page 7 of my book: كتاب را مي خوانم [ناخوانا] A-12. Preserve the unclear passage and show what you corrected.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
