---
name: fezi-studio-premium
description: "Use for FEZI Studio Premium workflows. Coordinate advanced development and deployment workflows with clear component availability, testing and cost checks."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Studio Premium

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define project requirements.
2. Compare available services and cost.
3. Plan development and deployment.
4. Verify each integration.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My system receives 12 jobs per minute and each job takes 20 seconds. Estimate the minimum concurrency and flag where I need headroom.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
