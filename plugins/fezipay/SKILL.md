---
name: fezipay
description: "Use for FeziPay workflows. Design legitimate payment and invoicing workflows with provider requirements, reconciliation and privacy safeguards."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FeziPay

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Define payment use case.
2. Review authorized provider capabilities.
3. Document records and reconciliation.
4. Test using sandbox transactions.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> My test events include e1 twice for transaction t1, a successful payment of 12,000 rials. Deduplicate them and show the draft reconciliation total.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
