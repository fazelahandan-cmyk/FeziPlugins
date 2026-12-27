---
name: hostgpt-gitfez
description: "Use for HostGPT / GitFez workflows. Plan project hosting and deployment through documented build, service configuration and operational checks."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# HostGPT / GitFez

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory application requirements.
2. Compare hosting capabilities.
3. Configure a scoped deployment plan.
4. Validate runtime and domain status.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Build a deployment status card for my project. Build B succeeded, but live traffic still reaches version A. Include sample JSON and explain when to update each status.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
