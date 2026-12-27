---
name: plugin-boss
description: "Use for Plugin Boss workflows. Design specialized agent responsibilities and coordinate tools with explicit boundaries, quality checks and handoffs."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Plugin Boss

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Break the goal into tasks.
2. Assign compatible agents and permissions.
3. Set evidence and quality gates.
4. Review completed outputs.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Design a read-only reviewer role for my contract review workflow. Give me the permissions and two acceptance checks.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
