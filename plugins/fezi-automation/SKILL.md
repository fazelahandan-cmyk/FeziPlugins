---
name: fezi-automation
description: "Use for FEZI Automation workflows. Create auditable workflow designs using n8n and reusable skills, with error handling and explicitly scoped service access."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Automation

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Map triggers and actions.
2. Configure least-privilege credentials.
3. Add retries and validation.
4. Test before scheduling.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Design an n8n workflow for my order webhook that handles a repeated event_id. Include the nodes and sample success and duplicate inputs.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
