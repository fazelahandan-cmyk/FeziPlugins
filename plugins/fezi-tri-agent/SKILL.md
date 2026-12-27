---
name: fezi-tri-agent
description: "Use for FEZI Tri-Agent workflows. Coordinate Codex, Claude Code and Hermes Agent as distinct planning, implementation and review roles for an authorized development task."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Tri-Agent

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define the task and scope.
2. Assign separate agent roles.
3. Compare code reviews and test results.
4. Merge only reviewed changes.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Split my login API change into planning, implementation, and review. Give each role a brief, a merge order, and shared acceptance criteria.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
