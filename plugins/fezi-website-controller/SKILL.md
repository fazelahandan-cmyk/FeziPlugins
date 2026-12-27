---
name: fezi-website-controller
description: "Use for FEZI Website Controller workflows. Maintain an authorized FEZI Studio website through scoped content updates, quality checks and reversible publishing plans."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Website Controller

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect current site version.
2. Identify intended edits.
3. Preview and review changes.
4. Publish only approved changes and verify.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Use the Arina README to assess guest access to a featured image. Show documented roles and routes, and distinguish them from what requires testing.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
