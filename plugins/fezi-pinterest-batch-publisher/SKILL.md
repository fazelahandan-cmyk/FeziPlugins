---
name: fezi-pinterest-batch-publisher
description: "Use for FEZI Pinterest Batch Publisher workflows. Prepare authorized image collections and descriptive metadata for scheduled or batch Pinterest publication."
metadata:
  author: FEZI Studio and Fazel Esmaeilzadeh
  version: "1.2.0"
---

# FEZI Pinterest Batch Publisher

## Inputs

Ask for the project goal, relevant files or context, and any constraints on the deliverable. Use the user's inputs to tailor the workflow.

## Workflow

1. Inventory licensed images.
2. Draft titles and descriptions.
3. Review target boards and schedule.
4. Check publication results after approval.

Present the result for the user's review. When a step depends on an external tool or account, identify the dependency and report the evidence available for that step.

## Example request

> Prepare a Pinterest CSV draft for my Nature board. a.jpg and b.jpg have the same hash. Flag the duplicate and show which item is ready for review.

## Acceptance criteria

- The result addresses the requested task and uses the supplied context.
- The result covers the workflow above and identifies missing inputs where they affect the outcome.
- Any external action reported as complete has a corresponding tool result.
