---
name: gitfez-host-manager
description: "Use for GitFez Host Manager workflows. Coordinate repository, hosting and deployment planning with clear service boundaries and safe operational checks."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# GitFez Host Manager

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inspect repository and host settings.
2. Plan build and secrets configuration.
3. Validate staging deployment.
4. Prepare rollback and release notes.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My proxy returns 502. My app listens on port 3000 and the upstream points to port 4000. Explain what to verify and how to roll back.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
