---
name: fezi-ai-command-center
description: "Use for FEZI AI Command Center workflows. Organize AI projects, assigned agents, task state and review evidence in a coherent development workflow."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI AI Command Center

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory tasks and dependencies.
2. Define agent roles.
3. Track milestones and blockers.
4. Verify completed work against acceptance criteria.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My release depends on tests, tests depend on an API, and the API depends on the release. Identify the cycle and propose a workable order.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
