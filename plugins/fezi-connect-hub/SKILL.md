---
name: fezi-connect-hub
description: "Use for FEZI Connect Hub workflows. Map connections between services and social accounts while identifying authentication scopes, data flow and missing access."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Connect Hub

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory required services.
2. Map permission scopes.
3. Create an integration plan.
4. Verify connections without storing plaintext secrets.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My account connection can read data, but publishing returns HTTP 403. Help me check permissions and propose the next verification step.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
