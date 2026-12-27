---
name: fezi-agent
description: "Use for FEZI Agent workflows. Coordinate bounded project-building tasks with transparent status, evidence and checkpoints for review."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Agent

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Clarify goal and constraints.
2. Break work into steps.
3. Execute authorized operations.
4. Verify outputs and hand off remaining work.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Create a task tracker CSV for me with title, owner, and status columns and two example rows. Show me how to use it.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
