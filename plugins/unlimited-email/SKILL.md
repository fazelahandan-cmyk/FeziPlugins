---
name: unlimited-email
description: "Use for Unlimited Email workflows. Design approved email and alias workflows with clear provider limits, consent, authentication and abuse safeguards."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# Unlimited Email

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory authorized addresses.
2. Check provider rules.
3. Configure legitimate aliases or templates.
4. Review recipients and deliverability.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Draft a short email to follow up on my invoice. Give me a subject and body with a placeholder for the recipient.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
